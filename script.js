// ===============================
// DARK MODE
// ===============================

const themeButton = document.getElementById("themeButton");

themeButton.onclick = function () {

    document.body.classList.toggle("dark");

    const icon = themeButton.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.className = "fa-solid fa-sun";

    }

    else {

        icon.className = "fa-solid fa-moon";

    }

};



// ===============================
// SCROLL TO TOP
// ===============================

const topButton = document.getElementById("topButton");

topButton.onclick = function () {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};



// ===============================
// ROADMAP GENERATOR
// ===============================

const button = document.getElementById("generateRoadmap");

button.onclick = function(){

    const course=document.getElementById("course").value;

    const year=document.getElementById("year").value;

    const career=document.getElementById("career").value;

    const level=document.getElementById("level").value;

    if(course=="Select Course" ||

       year=="Select Year" ||

       career=="Select Goal"){

        alert("Please fill all the details.");

        return;

    }

    let subjects=[];

    let skills=[];

    let projects=[];

    let certifications=[];



// ===============================
// COMPUTER SCIENCE
// ===============================

if(course=="Computer Science"){

subjects=[

"Data Structures",

"DBMS",

"Operating Systems",

"Computer Networks"

];



skills=[

"Java",

"Git",

"GitHub",

"SQL",

"HTML",

"CSS",

"JavaScript"

];



projects=[

"Portfolio Website",

"Student Management System",

"Library Management"

];



certifications=[

"AZ-900",

"AWS Cloud Practitioner"

];

}



// ===============================
// AI
// ===============================

else if(course=="Artificial Intelligence"){

subjects=[

"Machine Learning",

"Python",

"Deep Learning",

"Mathematics"

];



skills=[

"Python",

"Numpy",

"Pandas",

"TensorFlow",

"Git"

];



projects=[

"Chatbot",

"Face Detection",

"Image Classifier"

];



certifications=[

"Google AI",

"Azure AI Fundamentals"

];

}



// ===============================
// IT
// ===============================

else if(course=="Information Technology"){

subjects=[

"Networking",

"DBMS",

"Cloud",

"Operating Systems"

];



skills=[

"Linux",

"SQL",

"Java",

"Git",

"HTML"

];



projects=[

"Attendance System",

"Portfolio",

"Cloud Storage"

];



certifications=[

"AZ-900",

"AWS"

];

}



// ===============================
// DEFAULT
// ===============================

else{

subjects=[

"Core Subjects"

];



skills=[

"Programming",

"Git",

"Communication"

];



projects=[

"Mini Project"

];



certifications=[

"NPTEL"

];

}



// ===============================
// DISPLAY RESULT
// ===============================

const output=document.getElementById("roadmapOutput");

output.innerHTML=`

<div class="roadmap-card">

<i class="fa-solid fa-book-open"></i>

<h3>Recommended Subjects</h3>

<ul>

${subjects.map(item=>`<li>${item}</li>`).join("")}

</ul>

</div>



<div class="roadmap-card">

<i class="fa-solid fa-code"></i>

<h3>Skills To Learn</h3>

<ul>

${skills.map(item=>`<li>${item}</li>`).join("")}

</ul>

</div>



<div class="roadmap-card">

<i class="fa-solid fa-diagram-project"></i>

<h3>Projects</h3>

<ul>

${projects.map(item=>`<li>${item}</li>`).join("")}

</ul>

</div>



<div class="roadmap-card">

<i class="fa-solid fa-certificate"></i>

<h3>Certifications</h3>

<ul>

${certifications.map(item=>`<li>${item}</li>`).join("")}

</ul>

</div>

`;



output.scrollIntoView({

behavior:"smooth"

});

};



// ===============================
// NAVBAR SHADOW
// ===============================

window.addEventListener("scroll",function(){

const navbar=document.querySelector(".navbar");

if(window.scrollY>50){

navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.15)";

}

else{

navbar.style.boxShadow="0 5px 20px rgba(0,0,0,.08)";

}

});