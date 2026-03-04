const createElement = (arr) =>{
    const htmlElement = arr.map((el)=> `<span class="btn">${el}</span>`)
    return (htmlElement.join(" "));
};


function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}
const manageSpinner = (status)=>{
    if(status == true){
        document.getElementById("spineerContinaer").classList.remove('hidden');
        document.getElementById("word-container").classList.add('hidden');
    } else{
        document.getElementById("word-container").classList.remove('hidden');
        document.getElementById("spineerContinaer").classList.add('hidden');
    } 
}

const loadData = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all') //response of promise
        .then((res) => res.json()) //promise of json data
        .then((data) => displayLessons(data.data));
};

const removeActive = () => {
    const lessonsBtn = document.querySelectorAll(".lesson-btn");
    lessonsBtn.forEach((btn) => btn.classList.remove("active"))
}

const loadLevelWord = (id) => {
    manageSpinner(true)
    // console.log(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    // console.log(url);
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            removeActive(); //remove bg color from unactive button
            const clickBtn = document.getElementById(`lesson-Btn-${id}`)
            // console.log(clickBtn);
            clickBtn.classList.add("active")
            displayLabelWord(data.data)
        });
};

const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    // console.log(url);
    // fetch(url).then((res)=>res.json()).then((data)=>console.log(data));
    const res = await fetch(url);
    const details = await res.json();
    displayDetails(details.data);
    document.getElementById('my_modal_5').showModal();
};

const displayDetails = (word) => {
    // console.log(word);
    const wordContainer = document.getElementById("details-container");
    wordContainer.innerHTML = `
     <div class="">
                    <h2 class="text-2xl font-bold">${word.word}(<i class="fa-solid fa-microphone"></i>: ${word.pronunciation})</h2>
                </div>
                <div>
                    <p class="font-bold">Meaning</p>
                    <p>${word.meaning}</p>
                </div>
                <div>
                    <h2 class="font-bold">Example</h2>
                    <p>${word.sentence}</p>
                </div>
                <div>
                    <h2 class="font-bold">Synonyms</h2>
                    <div class="">${createElement(word.synonyms)}</div>
                </div>
    `
};

const displayLabelWord = (words) => {
    // console.log(word);
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = '';

    if (words.length === 0) {
        wordContainer.innerHTML = `
         <div class="text-center col-span-full rounded-xl space-y-10">
           <img src="assets/alert-error.png" class="block mx-auto" alt="">
            <p class="font-bangla text-2xl font-medium text-gray-400 ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bangla font-bold text-3xl ">নেক্সট Lesson এ যান</h2>
        </div>
        `;
        manageSpinner(false)
        return;
    }
    words.forEach((word) => {
        // console.log(word);
        //create new div
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-5">
            <h2 class="font-bold text-2xl ">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <div class="font-bangla text-2xl font-medium">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায়নি"}"
        </div>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91ff10] hover:bg-[#1A91ff80]"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91ff10] hover:bg-[#1A91ff80]"><i class="fa-solid fa-bullhorn"></i></button>
            </div>
        </div>
        `;
        wordContainer.append(card);
    });
    manageSpinner(false)
}

const displayLessons = (lessons) => {
    // console.log(lessons)
    //get the container & set empty 
    const labelContainer = document.getElementById("label-container");
    labelContainer.innerHTML = "";
    //get into every lessons
    for (let lesson of lessons) {
        //create element
        const btnDiv = document.createElement('div');
        //set innerHTML
        btnDiv.innerHTML = `
        <button id="lesson-Btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn lesson-btn btn-outline btn-primary"> <i class="fa-solid fa-circle-question"></i>Lessons - ${lesson.level_no}</button>
        `
        //append into labelContainer
        labelContainer.append(btnDiv)
    }

};
loadData();

document.getElementById("btn-search").addEventListener('click',()=>{
    removeActive();
    const input =  document.getElementById("input-search")
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue);
    fetch("https://openapi.programming-hero.com/api/words/all").then((res)=>res.json()).then((data)=>{
        const allWords = data.data;
        console.log(allWords);
        const filterWords = allWords.filter(word=>word.word.toLowerCase().includes(searchValue));
        displayLabelWord(filterWords)
    });
})