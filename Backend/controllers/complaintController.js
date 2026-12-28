import Complaint from "../models/Complaint.js";
import Notification from "../models/Notifications.js";
import { analyzeComplaintAI } from "../utils/gemini.js";

// Submit Complaint
export const submitComplaint = async (req, res) => {
  try {
    const {
      category,
      title,
      description,
      address,
      latitude,
      longitude,
    } = req.body;

    // Get uploaded files with normalized forward slashes
    const images = [];
    const videos = [];

    if (req.files) {
      req.files.forEach((file) => {
        const cleanPath = file.path.replace(/\\/g, "/");
        if (file.mimetype.startsWith("image")) {
          images.push(cleanPath);
        }
        if (file.mimetype.startsWith("video")) {
          videos.push(cleanPath);
        }
      });
    }

    // Process AI prediction if provided, or perform automatic triage
    let aiPrediction = null;
    if (req.body.aiPrediction) {
      try {
        aiPrediction =
          typeof req.body.aiPrediction === "string"
            ? JSON.parse(req.body.aiPrediction)
            : req.body.aiPrediction;
      } catch (err) {
        console.error("Error parsing aiPrediction:", err);
      }
    }

    if (!aiPrediction) {
      try {
        aiPrediction = await analyzeComplaintAI({
          title,
          description,
          category,
          address,
        });
      } catch (err) {
        console.error("AI Triage on submit error:", err);
      }
    }

    const isEmergency = Boolean(aiPrediction?.isEmergency || req.body.isEmergency);
    const priority = isEmergency ? "High" : (req.body.priority || aiPrediction?.priority || "Medium");
    const emergencyReason = isEmergency ? (aiPrediction?.urgencyReason || "Emergency hazard prioritized by AI") : "";
    const department = req.body.department || aiPrediction?.department || "";

    const complaint = await Complaint.create({
      citizen: req.user._id,
      category: category || aiPrediction?.category || "General",
      title,
      description,
      location: {
        address,
        latitude,
        longitude,
      },
      images,
      videos,
      priority,
      isEmergency,
      emergencyReason,
      department,
      aiPrediction,
    });

    // Create Notification for Citizen
    await Notification.create({
      user: complaint.citizen,
      title: isEmergency ? "🚨 Emergency Hazard Priority Escalation" : "Complaint Submitted",
      message: isEmergency
        ? `EMERGENCY ALERT: Your complaint (${complaint.complaintId}) regarding "${complaint.title}" has been flagged as a critical hazard, escalated to HIGH priority, and placed at the TOP of the queue for rapid response.`
        : `Your complaint (${complaint.complaintId}) has been submitted successfully.`,
      type: "complaint",
    });

    res.status(201).json({
      success: true,
      message: isEmergency
        ? "Emergency hazard detected! Complaint escalated to HIGH priority and placed at the top of the queue."
        : "Complaint Submitted Successfully",
      complaint,
    });

  } catch (error) {
    console.error("Error submitting complaint:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Complaint History
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      citizen: req.user._id,
    }).sort({
      isEmergency: -1,
      createdAt: -1,
    });


    res.status(200).json({

      success:true,

      count:complaints.length,

      complaints,

    });


  }catch(error){

    res.status(500).json({

      success:false,

      message:error.message,

    });

  }

};



// Get Complaint Details
export const getComplaintById = async(req,res)=>{

  try{


    const complaint = await Complaint.findById(
      req.params.id
    )

    .populate(
      "citizen",
      "fullName email phone"
    )

    .populate(
      "assignedOfficer",
      "fullName email department"
    );


    if(!complaint){

      return res.status(404).json({

        success:false,

        message:"Complaint not found",

      });

    }


    res.status(200).json({

      success:true,

      complaint,

    });


  }catch(error){

    res.status(500).json({

      success:false,

      message:error.message,

    });

  }

};



// Get Assigned Complaints
export const getAssignedComplaints = async(req,res)=>{

  try{

    const complaints = await Complaint.find({

      assignedOfficer:req.user._id,

    })  

    .populate(
      "assignedOfficer",
      "fullName"
    )

    .sort({
      isEmergency: -1,
      createdAt: -1,
    });


    res.status(200).json({

      success:true,

      count:complaints.length,

      complaints,

    });


  }catch(error){

    res.status(500).json({

      success:false,

      message:error.message,

    });

  }

};



// Assign Complaint to Officer
export const assignComplaint = async(req,res)=>{

  try{

    const {
      complaintId
    } = req.params;


    const {
      officerId
    } = req.body;



    const complaint =
      await Complaint.findOne({
        complaintId,
      });



    if(!complaint){

      return res.status(404).json({

        success:false,

        message:"Complaint not found",

      });

    }



    complaint.assignedOfficer = officerId;

    complaint.status = "Assigned";


    await complaint.save();



    // Notification to Citizen

    await Notification.create({

      user: complaint.citizen,

      title:"Complaint Assigned",

      message:
      `Your complaint ${complaint.complaintId} has been assigned to an officer.`,

      type:"assignment",

    });



    // Notification to Officer

    await Notification.create({

      user: officerId,

      title:"New Complaint Assigned",

      message:
      `Complaint ${complaint.complaintId} has been assigned to you.`,

      type:"assignment",

    });



    res.status(200).json({

      success:true,

      message:"Complaint assigned successfully",

      complaint,

    });


  }catch(error){

    res.status(500).json({

      success:false,

      message:error.message,

    });

  }

};



// Update Complaint Status
export const updateComplaintStatus = async(req,res)=>{

  try{

    const {
      complaintId
    } = req.params;


    const {
      status,
      officerRemarks
    } = req.body;



    const complaint =
      await Complaint.findOne({
        complaintId,
      });



    if(!complaint){

      return res.status(404).json({

        success:false,

        message:"Complaint not found",

      });

    }



    complaint.status=status;


    if(officerRemarks){

      complaint.officerRemarks =
      officerRemarks;

    }



    if(status==="Resolved"){

      complaint.resolvedAt =
      new Date();

    }



    await complaint.save();



    await Notification.create({

      user: complaint.citizen,

      title:"Complaint Status Updated",

      message:
      `Your complaint ${complaint.complaintId} status changed to ${status}.`,

      type:"status",

    });



    res.status(200).json({

      success:true,

      message:"Complaint updated successfully",

      complaint,

    });



  }catch(error){

    res.status(500).json({

      success:false,

      message:error.message,

    });

  }

};



// Officer Dashboard Statistics
export const getOfficerDashboardStats = async(req,res)=>{

 try{

  const officerId=req.user._id;


  const total =
  await Complaint.countDocuments({

    assignedOfficer:officerId,

  });


  const assigned =
  await Complaint.countDocuments({

    assignedOfficer:officerId,

    status:"Assigned",

  });


  const inProgress =
  await Complaint.countDocuments({

    assignedOfficer:officerId,

    status:"In Progress",

  });


  const resolved =
  await Complaint.countDocuments({

    assignedOfficer:officerId,

    status:"Resolved",

  });



  res.status(200).json({

    success:true,

    stats:{
      total,
      assigned,
      inProgress,
      resolved,
    }

  });



 }catch(error){

  res.status(500).json({

    success:false,

    message:error.message,

  });

 }

};

// Track Complaint by complaintId or MongoDB ID (public/citizen)
export const trackComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    let complaint = await Complaint.findOne({ complaintId: id })
      .populate("assignedOfficer", "fullName email phone department")
      .populate("citizen", "fullName");

    if (!complaint && id.match(/^[0-9a-fA-F]{24}$/)) {
      complaint = await Complaint.findById(id)
        .populate("assignedOfficer", "fullName email phone department")
        .populate("citizen", "fullName");
    }

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found. Please verify the Complaint ID (e.g. CMP-123456).",
      });
    }

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};