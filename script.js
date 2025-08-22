  document.addEventListener('DOMContentLoaded', function(){
    let quizData = {
  "sections": [
    {
      "sectionTitle": "General Knowledge",
      "questions": [
        {
          "questiontype": "mcq",
          "question": "Which planet is known as the Red Planet?",
          "options": ["Earth", "Mars", "Jupiter", "Saturn"],
          "answer": "Mars"
        },
        {
          "questiontype": "mcq",
          "question": "What is the capital of Japan?",
          "options": ["Beijing", "Seoul", "Tokyo", "Bangkok"],
          "answer": "Tokyo"
        },
        {
          "questiontype": "mcq",
          "question": "Which is the largest continent in the world?",
          "options": ["Asia", "Africa", "Europe", "Australia"],
          "answer": "Asia"
        },
        { "questiontype": "input", "question": "Which is the largest ocean in the world?", "answer": "Pacific Ocean" },
        { "questiontype": "input", "question": "Who is known as the Father of the Nation in India?", "answer": "Mahatma Gandhi" },
        { "questiontype": "input", "question": "Which country is called the Land of the Rising Sun?", "answer": "Japan" }
      ]
    },
    {
      "sectionTitle": "Science",
      "questions": [
        {
          "questiontype": "mcq",
          "question": "What gas do plants absorb from the atmosphere?",
          "options": ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
          "answer": "Carbon Dioxide"
        },
        {
          "questiontype": "mcq",
          "question": "What is H2O commonly known as?",
          "options": ["Oxygen", "Hydrogen", "Water", "Salt"],
          "answer": "Water"
        },
        {
          "questiontype": "mcq",
          "question": "Which part of the plant makes food?",
          "options": ["Root", "Stem", "Leaf", "Flower"],
          "answer": "Leaf"
        },
        { "questiontype": "input", "question": "What is the chemical symbol for Gold?", "answer": "Au" },
        { "questiontype": "input", "question": "What is the powerhouse of the cell?", "answer": "Mitochondria" },
        { "questiontype": "input", "question": "Which vitamin is produced when our skin is exposed to sunlight?", "answer": "Vitamin D" }
      ]
    },
    {
      "sectionTitle": "Maths",
      "questions": [
        {
          "questiontype": "mcq",
          "question": "What is 12 x 8?",
          "options": ["96", "88", "100", "104"],
          "answer": "96"
        },
        {
          "questiontype": "mcq",
          "question": "What is the square root of 81?",
          "options": ["7", "8", "9", "10"],
          "answer": "9"
        },
        {
          "questiontype": "mcq",
          "question": "Which is the smallest prime number?",
          "options": ["1", "2", "3", "5"],
          "answer": "2"
        },
        { "questiontype": "input", "question": "What is 45 divided by 5?", "answer": "9" },
        { "questiontype": "input", "question": "What is the value of Pi (approx to 2 decimal places)?", "answer": "3.14" },
        { "questiontype": "input", "question": "What is 15 squared?", "answer": "225" }
      ]
    },
    {
      "sectionTitle": "Indian History",
      "questions": [
        {
          "questiontype": "mcq",
          "question": "Who was the first Prime Minister of independent India?",
          "options": ["Mahatma Gandhi", "Sardar Patel", "Jawaharlal Nehru", "Subhas Chandra Bose"],
          "answer": "Jawaharlal Nehru"
        },
        {
          "questiontype": "mcq",
          "question": "In which year did India gain independence?",
          "options": ["1945", "1946", "1947", "1948"],
          "answer": "1947"
        },
        {
          "questiontype": "mcq",
          "question": "Who was known as the Iron Man of India?",
          "options": ["B. R. Ambedkar", "Sardar Vallabhbhai Patel", "Rajendra Prasad", "Lal Bahadur Shastri"],
          "answer": "Sardar Vallabhbhai Patel"
        },
        { "questiontype": "input", "question": "Who was the founder of the Maurya Empire?", "answer": "Chandragupta Maurya" },
        { "questiontype": "input", "question": "In which year did the Jallianwala Bagh Massacre take place?", "answer": "1919" },
        { "questiontype": "input", "question": "Which Mughal emperor built the Taj Mahal?", "answer": "Shah Jahan" }
      ]
    }
  ]
}
    
     initSections();

     function initSections(){
        let sections = document.querySelectorAll('.section');
        sections.forEach((section)=>{
          section.addEventListener("click", ()=>{
              let sectionNumber = parseInt(section.getAttribute('data-section'));
            startQuiz(sectionNumber);
          })
        })
     }

     function startQuiz(index){
        const currentQuestions = quizData.sections[index].questions;
        let currentQuestionIndex = 0;
        let score = 0;
        let answerSelected = false;

        document.getElementById("quiz-container").style.display = "none";
        document.getElementById("question-container").style.display = "block";
        document.getElementById("question-container").innerHTML = `<p id = "score">Score:0</p>
          <div id="question"></div>
          <div id="options"></div>
          <button id="next-button">Next</button>`;

        showQuestions();


        function showQuestions(){

          const question = currentQuestions[currentQuestionIndex];
          const questionsElement = document.getElementById('question');
          const optionsElement = document.getElementById('options');

            questionsElement.textContent = question.question;
            optionsElement.innerHTML = ""; 
            
            if(question.questiontype === "mcq"){
                question.options.forEach(option => {
                const optionElement = document.createElement('div');
                  optionElement.textContent = option; 
                  optionElement.addEventListener("click", function(){
                    if(!answerSelected){
                   answerSelected = true; 
                   optionElement.classList.add("selected");
                  //  highlightSelectedOption(optionElement);
                   checkAnswer(option, question.answer);
                   }
                  });
                  optionsElement.appendChild(optionElement);
                });
            }else{
              const inputElement = document.createElement('input');
              inputElement.type = question.questiontype === 'number' ? 'number' : 'text'; 
              const submitButton = document.createElement('button');
              submitButton.textContent = 'submit Answer';
              submitButton.className = 'submit-answer';

               submitButton.onclick = ()=>{
                   if(!answerSelected){
                     answerSelected = true;
                     checkAnswer(inputElement.value.toString(), question.answer.toString());  
                   }
               };

               optionsElement.appendChild(inputElement);
               optionsElement.appendChild(submitButton); 
              

            }
       }  

        function checkAnswer(givenanswer, correctanswer){
           const feedbackElement = document.createElement('div'); 
           feedbackElement.id = 'feedback';
           if (givenanswer === correctanswer  || correctanswer.toLowerCase() === givenanswer.toLowerCase()  ){
              score++;
              feedbackElement.textContent = 'Correct!';
              feedbackElement.style.color = 'green';
           }else{
            feedbackElement.textContent = `Wrong. Correct answer: ${correctanswer}`;
            feedbackElement.style.color = 'red';
           }
           const optionsElement = document.getElementById('options');
           optionsElement.appendChild(feedbackElement);
           updateScore();

        }

        function updateScore(){
          document.getElementById('score').textContent = "Score:"+ score; 
        }




       document.getElementById("next-button").addEventListener("click", ()=>{
            if(currentQuestionIndex == currentQuestions.length-1  ){
              console.log("Quiz Over!")
              endQuiz();
            }else{
              answerSelected = false;
              currentQuestionIndex++;
              showQuestions();
           }
       })

        function endQuiz(){

          let questionContainer = document.getElementById('question-container');
          let quizContainer = document.getElementById('quiz-container');
          questionContainer.innerHTML = `
            <h1>Quiz Completed!</h1>
            <p>Your final score: ${score} / ${currentQuestions.length}</p>
            <button id = "home-button">Go to Home</button>
            `;
            document.getElementById('home-button').addEventListener('click', function(){
               quizContainer.style.display = 'grid';
               questionContainer.style.display = 'none';
            })
        }


     }

     

  })