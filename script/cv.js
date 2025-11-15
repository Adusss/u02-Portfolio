fetch("json/cv.json")
  .then((response) => response.json())
  .then((data) => {
    const container = document.getElementById("experience-list");
    const container2 = document.getElementById("education-list");

    data.experience.forEach((exp) => {
      const item = document.createElement("div");
      item.classList.add("experience-item", "fade-in");

      item.innerHTML = `
        <div class="experience-role-top">
          <p class="p-content-main">${exp.role}</p>
          <p class="experience-top-right">${exp.type}</p>
        </div>
        <div class="experience-down-holder">
          <div class="experience-company-down-left">
            <div class="experience-company-left">
              <img class="icon-office" src="images/icons/mdi_office-building.svg" alt="Company" />
              <p class="p-content-down">${exp.company}</p>
            </div>
            <div class="experience-company-left">
              <img class="icon-location" src="images/icons/carbon_location.svg" alt="Location" />
              <p class="p-content-down">${exp.location}</p>
            </div>
          </div>
          <div class="experience-date-right">
            <img class="icon-carbon" src="images/icons/gg_calendar-dates.svg" alt="Date" />
            <p class="p-content-down">${exp.dates}</p>
          </div>
        </div>
      `;

      container.appendChild(item);
      setTimeout(() => item.classList.add("visible"), 50);
    });

    data.education.forEach((edu) => {
      const item = document.createElement("div");
      item.classList.add("experience-item", "fade-in");

      item.innerHTML = `
      
        <div class="education-top">
          <p class="p-content-main">${edu.degree}</p>
          <p class="experience-top-right">${edu.type}</p>
        </div>
        <div class="education-down">
          <div class="education-company">
            <img class="icon-office" src="images/icons/mdi_office-building.svg" alt="School" />
            <p class="p-content-down">${edu.school}</p>
          </div>
          <div class="education-date">
            <img class="icon-carbon" src="images/icons/gg_calendar-dates.svg" alt="Date" />
            <p class="p-content-down">${edu.dates}</p>
          </div>
        </div>
      `;

      container2.appendChild(item);
      setTimeout(() => item.classList.add("visible"), 50);
    });
  })
  .catch((err) => console.error("Error:", err));
