document.addEventListener("DOMContentLoaded", () => {
  const testifiers = document.querySelectorAll(".testifier");
  const testimonies = document.querySelectorAll(".testimony");
  let activeIndex = 1; // initially testifier-2 (index 1)

  // Store original positions
  const originalPositions = [
    "box-1",
    "box-main", 
    "box-2",
    "box-3",
    "box-4"
  ];

  // Initialize positions
  testifiers.forEach((testifier, index) => {
    testifier.style.gridArea = originalPositions[index];
  });

  testifiers.forEach((testifier, index) => {
    testifier.addEventListener("click", () => {
      if (index === activeIndex) return; // Already active

      // Reset all active classes
      testifiers.forEach((t) => t.classList.remove("active"));
      testimonies.forEach((t) => t.classList.remove("active"));

      // Swap grid areas using transform instead of grid-area reassignment
      const clickedPosition = testifier.style.gridArea;
      const centerPosition = testifiers[activeIndex].style.gridArea;

      // Swap the grid areas
      testifier.style.gridArea = centerPosition;
      testifiers[activeIndex].style.gridArea = clickedPosition;

      // Activate clicked testifier
      testifier.classList.add("active");

      // Show corresponding testimony
      const num = index + 1;
      const targetTestimony = document.getElementById(`testimony-${num}`);
      if (targetTestimony) targetTestimony.classList.add("active");

      // Update active tracker
      activeIndex = index;
    });
  });

  // Set initial active state
  testifiers[1].classList.add("active");
  document.getElementById("testimony-2").classList.add("active");
});