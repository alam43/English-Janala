fetch("https://openapi.programming-hero.com/api/levels/all")
  .then((res) => res.json())
  .then((data) => {
    displayButton(data.data);
  });

const displayButton = (data) => {
  const lesson = document.getElementById("lesson");
  lesson.innerHTML = "";

  for (const btn of data) {
    const btnElement = document.createElement("button");
    btnElement.classList.add("btn", "btn-outline", "btn-primary");
    btnElement.innerText = `Lesson-${btn.level_no}`;
    lesson.appendChild(btnElement);

    btnElement.addEventListener("click", () => {
      fetchLevelData(btn.level_no);
    });
  }
};

const fetchLevelData = (id) => {
  fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then((res) => res.json())
    .then((data) => {
      showData(data.data);
    });
};

const showData = (data) => {
  const displayData = document.getElementById("display-data");
  displayData.innerHTML = "";

  if (data.length === 0) {
    displayData.innerHTML = `
      <div class="p-[15rem] col-span-3 space-y-3 text-center">
                    <img class="mx-auto" src="/assets/alert-error.png">
                    <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                    <h1 class="text-4xl ">নেক্সট Lesson এ যান</h1>
        </div>
    `;
    return;
  }

  for (const item of data) {
    console.log(item);
    const divElement = document.createElement("div");
    divElement.classList.add(
      "shadow-lg",
      "rounded-xl",
      "m-5",
      "bg-gradient-to-r",
      "from-blue-100",
      "to-purple-200",
      "p-6",
      "border",
      "border-gray-300",
      "transition",
      "transform",
      "hover:scale-105",
      "duration-300"
    );
    
    divElement.innerHTML = `
      <h1 class="text-center text-2xl font-bold">${item.word}</h1>
      <p class="text-xl text-center">${item.meaning}</p>
      <p class="font-bold text-center pt-4">"${item.pronunciation}"</p>
      <div class="flex justify-between">
        <button class="info-btn" data-word-id="${item.id}">
          <i class="fa-solid fa-circle-info w-6 h-6"></i>
        </button>
        <button><i class="fa-solid fa-volume-high w-6 h-6"></i></button>
      </div>
    `;
    
    displayData.appendChild(divElement);

    const infoBtn = divElement.querySelector('.info-btn');
    infoBtn.addEventListener('click', () => showWordDetails(item.id));
  }
};

const showWordDetails = async (wordId) => {
    const response = await fetch(`https://openapi.programming-hero.com/api/word/${wordId}`);
    const data = await response.json();
    
    if (data.status) {
      const wordDetails = data.data;
      const modal = document.getElementById('word_details_modal');
      
      document.getElementById('modal_word').textContent = wordDetails.word;
      document.getElementById('modal_meaning').textContent = wordDetails.meaning;
      
      const exampleContainer = document.getElementById('modal_example');
      if (wordDetails.example) {
        exampleContainer.textContent = wordDetails.example;
        exampleContainer.classList.add('text-gray-700', 'italic');
      } else {
        exampleContainer.textContent = 'No example available';
        exampleContainer.classList.add('text-gray-500');
      }
      
      const synonymsContainer = document.getElementById('modal_synonyms');
      synonymsContainer.innerHTML = '';
      if (wordDetails.synonyms && wordDetails.synonyms.length > 0) {
        wordDetails.synonyms.forEach(synonym => {
          const span = document.createElement('span');
          span.className = 'bg-white px-4 py-2 rounded-full text-sm shadow-sm hover:shadow-md transition-shadow duration-200';
          span.textContent = synonym;
          synonymsContainer.appendChild(span);
        });
      } else {
        synonymsContainer.innerHTML = '<p class="text-gray-500">No synonyms available</p>';
      }
      
      modal.showModal();
    }
};

document.getElementById("learn-btn").addEventListener("click", function () {
  document.querySelector("#learn").scrollIntoView({
    behavior: "smooth",
  });
});
document.getElementById("faq-btn").addEventListener("click", function () {
  document.querySelector("#faq").scrollIntoView({
    behavior: "smooth",
  });
});
