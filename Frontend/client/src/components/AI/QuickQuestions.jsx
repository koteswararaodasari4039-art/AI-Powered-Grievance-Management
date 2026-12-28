import {
  FaQuestionCircle
} from "react-icons/fa";


const QuickQuestions = ({ onSelect }) => {


  const questions = [

    "How to submit complaint?",

    "Track my complaint",

    "Which department handles garbage?",

    "How long does resolution take?",

    "How can I upload evidence?"

  ];



  return (

    <div className="bg-white rounded-2xl p-6 shadow-md">


      <div className="flex items-center gap-3 mb-5">


        <FaQuestionCircle className="text-blue-600 text-xl"/>


        <h2 className="text-lg font-bold">

          Quick Questions

        </h2>


      </div>




      <div className="flex flex-wrap gap-3">


        {
          questions.map((question,index)=>(


            <button

              key={index}

              onClick={()=>onSelect(question)}

              className="
              bg-blue-50
              text-blue-700
              px-4
              py-2
              rounded-full
              hover:bg-blue-600
              hover:text-white
              transition
              "

            >

              {question}

            </button>


          ))

        }


      </div>


    </div>

  );

};


export default QuickQuestions;