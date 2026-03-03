const loadData = () =>{
    fetch('https://openapi.programming-hero.com/api/levels/all') //response of promise
    .then((res)=>res.json()) //promise of json data
    .then((data)=>displayLessons(data.data));
};

const loadLevelWord = (id) =>{
    // console.log(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    // console.log(url);
    fetch(url).then((res)=>res.json()).then((data)=>displayLabelWord(data.data));
};

const displayLabelWord = (words) =>{
    // console.log(word);
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML= '';

    words.forEach((word) =>{
        console.log(word);
        //create new div
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-5">
            <h2 class="font-bold text-2xl ">${word.word}</h2>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <div class="font-bangla text-2xl font-medium">"${word.meaning} / ${word.pronunciation}"</div>
            <div class="flex justify-between items-center">
                <button class="btn bg-[#1A91ff10] hover:bg-[#1A91ff80]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1A91ff10] hover:bg-[#1A91ff80]"><i class="fa-solid fa-bullhorn"></i></button>
            </div>
        </div>
        `;
        wordContainer.append(card);
    });
}

const displayLessons = (lessons)=>{
    // console.log(lessons)
    //get the container & set empty 
    const labelContainer = document.getElementById("label-container");
    labelContainer.innerHTML = "";
    //get into every lessons
    for(let lesson of lessons){
        //create element
        const btnDiv = document.createElement('div');
        //set innerHTML
        btnDiv.innerHTML = `
        <button onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary"> <i class="fa-solid fa-circle-question"></i>Lessons - ${lesson.level_no}</button>
        `
        //append into labelContainer
        labelContainer.append(btnDiv)
    }
     
};
loadData();