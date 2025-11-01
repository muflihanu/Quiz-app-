import React, { useState } from 'react';
import './Quiz.css';
import { data } from '../assets/football';

export const Quiz = () => {
  const [index,Setindex]=useState(0);
  const [question,Setquestion]=useState(data[index]);
  const [oneans,Setoneans]=useState(false);
  const [score,Setscore]=useState(0);
  const [finish,Setfinish]=useState(false);

  const checkAns=(e,ans)=>{
    if(oneans===false){
      if(question.answer ==ans){
        e.target.classList.add("currect");
        Setscore(score+1);
         Setoneans(true);
  
      }else{
        e.target.classList.add("wrong");

        const alloptions=document.querySelectorAll('.list li');
        alloptions.forEach((item)=>{
          if(item.textContent===question.answer){
            item.classList.add('currects');

          }
        });
       Setoneans(true);
      }  
    }
    };

  const nextq=()=>{
    if(oneans ===true){
      if(index+1<data.length){

        Setindex(index+1);
        Setquestion(data[index+1]);
        Setoneans(false);

        const allop=document.querySelectorAll(".list li");
        allop.forEach((item)=>{
        item.classList.remove("currect","currects","wrong");
        
          });
        

      }else{
        Setfinish(true);
      }
      
        
    }
  
  }  
    
  return (
    <div className='container-fluid d-flex justify-content-center align-items-center'>
      <div className='quiz-container'>
        <h1 className='text-success text-center'>Quiz Time!!</h1>
        <hr className='hr' />
  
        {finish === true ? (
          <>
            <div className='final-div text-center'>
              <h1 className='text-primary'>Quiz Is Over!!!</h1>
              <h2 className=''>Your Score :<span className='text-danger'>{score}</span></h2>
              <button
                className='bt'
                onClick={() => {
                  Setindex(0);
                  Setquestion(data[0]);
                  Setscore(0);
                  Setfinish(false);
                  Setoneans(false);
                }}
              >
                Restart
              </button>
            </div>
          </>
        ) : (
          <>
            <h5 className='heading text-center'>
              {index + 1}. {question.question}
            </h5>
            <div className='list-head text-center'>
              <ul className='list text-center'>
                <li onClick={(e) => checkAns(e, question.options[0])}>
                  {question.options[0]}
                </li>
                <li onClick={(e) => checkAns(e, question.options[1])}>
                  {question.options[1]}
                </li>
                <li onClick={(e) => checkAns(e, question.options[2])}>
                  {question.options[2]}
                </li>
                <li onClick={(e) => checkAns(e, question.options[3])}>
                  {question.options[3]}
                </li>
              </ul>
              <button onClick={nextq} className='bt'>
                Next
              </button>
              <p>
                {index + 1} of {data.length}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
  
}
