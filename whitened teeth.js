document.addEventListener("DOMContentLoaded", function () {
  var stepBoxes = document.querySelectorAll(".step-checkbox");
  var chapters = document.querySelectorAll(".chapter");
  var hasCheered = false;

  function updateTutorial() {
    var stepsDone = 0;
    var chaptersDone = 0;

    stepBoxes.forEach(function (box) {
      var stepRow = box.closest(".step");
      stepRow.classList.toggle("done", box.checked);
      if (box.checked) stepsDone++;
    });

    chapters.forEach(function (chap) {
      var boxes = chap.querySelectorAll(".step-checkbox");
      var allChecked = boxes.length > 0;

      boxes.forEach(function (b) {
        if (!b.checked) allChecked = false;
      });

      chap.querySelector(".status-text").innerText = allChecked ? "Complete" : "Incomplete";
      chap.classList.toggle("completed", allChecked);
      if (allChecked) chaptersDone++;
    });

    document.getElementById("steps-counter").innerText = stepsDone + "/" + stepBoxes.length;
    document.getElementById("chapters-counter").innerText = chaptersDone + "/" + chapters.length;

    if (stepsDone === stepBoxes.length && !hasCheered && stepBoxes.length > 0) {
      new Audio("Asset Images/Double Exposure/tutorial_complete.mp3").play().catch(function () {});
      hasCheered = true;
    } else if (stepsDone < stepBoxes.length) {
      hasCheered = false;
    }
  }

  stepBoxes.forEach(function (box) {
    box.addEventListener("change", updateTutorial);
    
    var stepRow = box.closest(".step");
    stepRow.addEventListener("click", function (e) {
      if (e.target !== box) {
        box.checked = !box.checked;
        updateTutorial();
      }
    });
  });

  chapters.forEach(function (chap) {
    chap.querySelector(".collapse-btn").addEventListener("click", function () {
      chap.classList.toggle("collapsed");
    });

    var imagesBox = chap.querySelector(".chapter-images-checkbox");
    if (imagesBox) {
      imagesBox.addEventListener("change", function () {
        chap.classList.toggle("images-hidden", this.checked);
      });
    }

    var redoBtn = chap.querySelector(".redo-btn");
    if (redoBtn) {
      redoBtn.addEventListener("click", function () {
        chap.querySelectorAll(".step-checkbox").forEach(function (b) {
          b.checked = false;
        });
        updateTutorial();
      });
    }

    var statusBtn = chap.querySelector(".status-text");
    if (statusBtn) {
      statusBtn.addEventListener("click", function () {
        chap.querySelectorAll(".step-checkbox").forEach(function (b) {
          b.checked = true;
        });
        updateTutorial();
      });
    }
  });

  var modal = document.getElementById("my-modal");
  var modalImg = document.getElementById("modal-img");

  document.querySelectorAll(".image-card img").forEach(function (img) {
    img.addEventListener("click", function () {
      modal.style.display = "block";
      modalImg.src = this.src;
      this.closest(".image-card").classList.add("undimmed");
    });
  });

  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
      document.querySelectorAll(".image-card.undimmed").forEach(function (c) {
        c.classList.remove("undimmed");
      });
    }
  });

  updateTutorial();
});
