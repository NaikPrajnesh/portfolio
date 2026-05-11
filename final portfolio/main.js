document.addEventListener("DOMContentLoaded", () => {

  const projectData = {

    blockchain: {
      title: "AgriConnect Platform",
      description:
        "A MERN stack platform connecting farmers directly with companies for easier product selling and communication.",
      tags: ["MERN Stack", "MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/NaikPrajnesh",
      image: "assets/images/projects/project1.png"
    },

    pdf: {
      title: "Wastix Smart Waste System",
      description:
        "Smart waste management platform focused on cleaner waste collection and monitoring systems.",
      tags: ["JavaScript", "Web Development", "Smart System"],
      github: "https://github.com/NaikPrajnesh",
      image: "assets/images/projects/project2.png"
    },

    ai: {
      title: "GuardianX Browser Extension",
      description:
        "Browser extension project focused on improving online safety and smarter browsing experience.",
      tags: ["JavaScript", "Browser Extension", "Security"],
      github: "https://github.com/NaikPrajnesh",
      image: "assets/images/projects/project3.png"
    }

  };

  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDescription");
  const modalTags = document.getElementById("modalTags");
  const modalGithub = document.getElementById("modalGithub");
  const modalImage = document.getElementById("modalImage");
  const closeBtn = document.querySelector(".close-btn");

  document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("click", () => {

      const key = card.dataset.project;
      const data = projectData[key];

      if (!data) return;

      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;
      modalGithub.href = data.github;
      modalImage.src = data.image;

      modalTags.innerHTML = data.tags
        .map(tag => `<span class="tag">${tag}</span>`)
        .join("");

      modal.style.display = "flex";
    });

  });

  if (closeBtn) {

    closeBtn.onclick = () => {
      modal.style.display = "none";
    };

  }

  window.addEventListener("click", (e) => {

    if (e.target === modal) {
      modal.style.display = "none";
    }

  });

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (form) {

    form.addEventListener("submit", async (e) => {

      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill all fields.";
        return;
      }

      status.textContent = "Sending...";

      try {

        const response = await fetch("https://api.web3forms.com/submit", {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },

          body: JSON.stringify({
            access_key: "df043ca9-2a3d-4a7d-b011-926e88283d10",
            name,
            email,
            message
          })

        });

        if (response.ok) {

          status.textContent = "Message sent successfully!";
          form.reset();

        } else {

          status.textContent = "Failed to send message.";

        }

      } catch (error) {

        status.textContent = "Server error.";

      }

    });

  }

  const glow = document.querySelector(".cursor-glow");

  window.addEventListener("mousemove", (e) => {

    if (glow) {

      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";

    }

  });

  const text = "Prajnesh Naik";
  let index = 0;

  function typeEffect() {

    const el = document.getElementById("typingText");

    if (!el) return;

    if (index < text.length) {

      el.textContent += text.charAt(index);
      index++;

      setTimeout(typeEffect, 100);

    }

  }

  typeEffect();

});

const palette = document.getElementById("commandPalette");
const input = document.getElementById("paletteInput");
const list = document.getElementById("paletteList");

const commands = [

  {
    name: "Go to Home",
    action: () => location.hash = "#home"
  },

  {
    name: "Go to Skills",
    action: () => location.hash = "#skills"
  },

  {
    name: "Go to Resume",
    action: () => location.hash = "#resume"
  },

  {
    name: "Go to Projects",
    action: () => location.hash = "#projects"
  },

  {
    name: "Go to About",
    action: () => location.hash = "#about"
  },

  {
    name: "Go to Contact",
    action: () => location.hash = "#contact"
  },

  {
    name: "Open GitHub",
    action: () => window.open("https://github.com/NaikPrajnesh")
  },

  {
    name: "Open LinkedIn",
    action: () => window.open("https://www.linkedin.com/in/prajnesh-naik-4aab69262")
  }

];

let selectedIndex = 0;

document.addEventListener("keydown", (e) => {

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {

    e.preventDefault();

    palette.style.display = "flex";

    input.focus();

    renderList(commands);

  }

  if (e.key === "Escape") {

    palette.style.display = "none";

  }

});

input.addEventListener("input", () => {

  const value = input.value.toLowerCase();

  const filtered = commands.filter(cmd =>
    cmd.name.toLowerCase().includes(value)
  );

  selectedIndex = 0;

  renderList(filtered);

});

function renderList(items) {

  list.innerHTML = "";

  items.forEach((cmd, index) => {

    const li = document.createElement("li");

    li.textContent = cmd.name;

    if (index === selectedIndex) {

      li.classList.add("active");

    }

    li.onclick = () => {

      cmd.action();

      palette.style.display = "none";

    };

    list.appendChild(li);

  });

}

document.addEventListener("keydown", (e) => {

  const items = list.querySelectorAll("li");

  if (!items.length) return;

  if (e.key === "ArrowDown") {

    selectedIndex = (selectedIndex + 1) % items.length;

  }

  if (e.key === "ArrowUp") {

    selectedIndex = (selectedIndex - 1 + items.length) % items.length;

  }

  if (e.key === "Enter") {

    items[selectedIndex].click();

  }

  items.forEach((el, i) => {

    el.classList.toggle("active", i === selectedIndex);

  });

});