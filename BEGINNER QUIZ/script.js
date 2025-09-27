
        const quizQuestions = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                correctAnswer: 0,
                explanation: "HTML stands for Hyper Text Markup Language, which is the standard language for creating web pages."
            },
            {
                question: "Which CSS property is used to change the text color?",
                options: [
                    "text-color",
                    "font-color",
                    "color",
                    "text-style"
                ],
                correctAnswer: 2,
                explanation: "The 'color' property in CSS is used to set the color of text."
            },
            {
                question: "Which symbol is used for single-line comments in JavaScript?",
                options: [
                    "//",
                    "/*",
                    "#",
                    "--"
                ],
                correctAnswer: 0,
                explanation: "In JavaScript, single-line comments start with //, while multi-line comments use /* ... */."
            },
            {
                question: "Which HTML tag is used to create a hyperlink?",
                options: [
                    "<link>",
                    "<a>",
                    "<href>",
                    "<hyperlink>"
                ],
                correctAnswer: 1,
                explanation: "The <a> tag (anchor tag) is used to create hyperlinks in HTML."
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                correctAnswer: 2,
                explanation: "CSS stands for Cascading Style Sheets, which is used to style HTML elements."
            }
        ];

       
        const startScreen = document.getElementById('start-screen');
        const quizScreen = document.getElementById('quiz-screen');
        const resultsScreen = document.getElementById('results-screen');
        const startBtn = document.getElementById('start-btn');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const restartBtn = document.getElementById('restart-btn');
        const questionNumber = document.getElementById('question-number');
        const totalQuestions = document.getElementById('total-questions');
        const questionText = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const feedback = document.getElementById('feedback');
        const scoreDisplay = document.getElementById('score');

        let currentQuestionIndex = 0;
        let userAnswers = Array(quizQuestions.length).fill(null);
        let score = 0;

       
        function initQuiz() {
            totalQuestions.textContent = quizQuestions.length;
            displayQuestion();
        }

        function displayQuestion() {
            const currentQuestion = quizQuestions[currentQuestionIndex];
            
            questionNumber.textContent = currentQuestionIndex + 1;
            questionText.textContent = currentQuestion.question;
            
            
            optionsContainer.innerHTML = '';
            
            
            currentQuestion.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.classList.add('option');
                
                
                if (userAnswers[currentQuestionIndex] === index) {
                    optionElement.classList.add('selected');
                }
                
                optionElement.textContent = option;
                optionElement.addEventListener('click', () => selectOption(index));
                optionsContainer.appendChild(optionElement);
            });
            
          
            prevBtn.disabled = currentQuestionIndex === 0;
            nextBtn.textContent = currentQuestionIndex === quizQuestions.length - 1 ? 'Finish' : 'Next';
            
            
            feedback.style.display = 'none';
        }

       
        function selectOption(optionIndex) {
          
            document.querySelectorAll('.option').forEach(option => {
                option.classList.remove('selected');
            });
            
         
            event.target.classList.add('selected');
            
          
            userAnswers[currentQuestionIndex] = optionIndex;
            
            
            const currentQuestion = quizQuestions[currentQuestionIndex];
            const isCorrect = optionIndex === currentQuestion.correctAnswer;
            
            feedback.textContent = isCorrect 
                ? "Correct! " + currentQuestion.explanation 
                : "Incorrect. " + currentQuestion.explanation;
                
            feedback.className = isCorrect ? 'feedback correct' : 'feedback incorrect';
            feedback.style.display = 'block';
            
            
            document.querySelectorAll('.option').forEach((option, index) => {
                if (index === currentQuestion.correctAnswer) {
                    option.classList.add('correct');
                } else if (index === optionIndex && !isCorrect) {
                    option.classList.add('incorrect');
                }
            });
        }

      
        function nextQuestion() {
            if (currentQuestionIndex < quizQuestions.length - 1) {
                currentQuestionIndex++;
                displayQuestion();
            } else {
                
                showResults();
            }
        }

        
        function previousQuestion() {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                displayQuestion();
            }
        }

       
        function showResults() {
            
            score = 0;
            userAnswers.forEach((answer, index) => {
                if (answer === quizQuestions[index].correctAnswer) {
                    score++;
                }
            });
            
            scoreDisplay.textContent = `${score}/${quizQuestions.length}`;
            
            
            quizScreen.style.display = 'none';
            resultsScreen.style.display = 'block';
        }

       
        function restartQuiz() {
            currentQuestionIndex = 0;
            userAnswers = Array(quizQuestions.length).fill(null);
            score = 0;
            
            resultsScreen.style.display = 'none';
            startScreen.style.display = 'block';
        }

       
        function startQuiz() {
            startScreen.style.display = 'none';
            quizScreen.style.display = 'block';
            initQuiz();
        }

       
        startBtn.addEventListener('click', startQuiz);
        nextBtn.addEventListener('click', nextQuestion);
        prevBtn.addEventListener('click', previousQuestion);
        restartBtn.addEventListener('click', restartQuiz);