let projects = JSON.parse(localStorage.getItem("projects")) || [];



function saveProjects() {

  localStorage.setItem(
    "projects",
    JSON.stringify(projects)
  );

}



function renderProjects() {

  const projectsContainer =
    document.getElementById("projects");

  projectsContainer.innerHTML = "";


  projects.forEach((project, index) => {

    const percent = Math.min(
      (project.raised / project.goal) * 100,
      100
    );


    projectsContainer.innerHTML += `

      <div class="card">

        <img src="${project.image}" alt="Project Image">

        <div class="card-content">

          <h2>${project.title}</h2>

          <p>${project.description}</p>

          <p><strong>Goal:</strong> ₹${project.goal}</p>

          <p><strong>Raised:</strong> ₹${project.raised}</p>


          <div class="progress-bar">

            <div
              class="progress"
              style="width:${percent}%"
            ></div>

          </div>


          <div class="donation-box">

            <input
              type="number"
              id="donation-${index}"
              placeholder="Enter Amount"
            >

            <button
              class="donate-btn"
              onclick="donate(${index})"
            >
              Donate
            </button>

          </div>


          <!-- Delete Single Project -->

          <button
            class="delete-btn"
            onclick="deleteProject(${index})"
          >
            Delete Project
          </button>

        </div>

      </div>
    `;

  });

}



function addProject() {

  const title =
    document.getElementById("title").value;

  const description =
    document.getElementById("description").value;

  const goal =
    document.getElementById("goal").value;

  const image =
    document.getElementById("image").value;


  if (!title || !description || !goal || !image) {

    alert("Please fill all fields");

    return;
  }


  const project = {

    title: title,

    description: description,

    goal: parseInt(goal),

    raised: 0,

    image: image

  };


  projects.push(project);

  saveProjects();

  renderProjects();


  document.getElementById("title").value = "";

  document.getElementById("description").value = "";

  document.getElementById("goal").value = "";

  document.getElementById("image").value = "";

}



function donate(index) {

  const amountInput =
    document.getElementById(`donation-${index}`);

  const amount = parseInt(amountInput.value);


  if (!amount || amount <= 0) {

    alert("Please enter valid amount");

    return;
  }


  projects[index].raised += amount;

  saveProjects();

  renderProjects();

  alert("Thank you for your donation ❤️");

}




function deleteProject(index) {

  const confirmDelete = confirm(
    "Are you sure you want to delete this project?"
  );

  if (!confirmDelete) {
    return;
  }

  projects.splice(index, 1);

  saveProjects();

  renderProjects();

}




function clearProjects() {

  localStorage.removeItem("projects");

  projects = [];

  renderProjects();

  alert("All projects deleted!");

}



renderProjects();