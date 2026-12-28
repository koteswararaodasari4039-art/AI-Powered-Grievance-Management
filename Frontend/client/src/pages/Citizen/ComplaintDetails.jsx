import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getComplaintById } from "../../api/complaintApi";

import ComplaintHeader from "../../components/ComplaintDetails/ComplaintHeader";
import ComplaintDescription from "../../components/ComplaintDetails/ComplaintDescription";
import ComplaintLocation from "../../components/ComplaintDetails/ComplaintLocation";
import EvidenceGallery from "../../components/ComplaintDetails/EvidenceGallery";
import AIResultCard from "../../components/ComplaintDetails/AIResultCard";
import ComplaintTimeline from "../../components/ComplaintDetails/ComplaintTimeline";
import OfficerRemarks from "../../components/ComplaintDetails/OfficerRemarks";

const ComplaintDetails = () => {

    const { id } = useParams();

    const [complaint,setComplaint]=useState(null);

    useEffect(()=>{
        loadComplaint();
    },[]);

    const loadComplaint=async()=>{
        try{

            const {data}=await getComplaintById(id);

            setComplaint(data.complaint);

        }catch(err){
            console.log(err);
        }
    }

    if(!complaint){
        return <h2 className="text-center mt-20">Loading...</h2>;
    }

    return(

        <div className="max-w-7xl mx-auto">

            <ComplaintHeader complaint={complaint}/>

            <ComplaintDescription complaint={complaint}/>

            <ComplaintLocation complaint={complaint}/>

            <EvidenceGallery complaint={complaint}/>

            <AIResultCard complaint={complaint}/>

            <ComplaintTimeline complaint={complaint}/>

            <OfficerRemarks complaint={complaint}/>

        </div>

    )

}

export default ComplaintDetails;