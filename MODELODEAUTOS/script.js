const marcasSelect = document.getElementById("marcas");
const modelosSelect = document.getElementById("modelos");

fetch("http://localhost:8888/marcas")
  .then((response) => response.text())
  .then((data) => {
    const marcas = data.split("\n");

    marcas.forEach((marca) => {
      const option = document.createElement("option");
      option.value = marca.trim();
      option.textContent = marca.trim();
      marcasSelect.appendChild(option);
    });

    marcasSelect.addEventListener("change", () => {
      const selectedMarca = marcasSelect.value;
      if (selectedMarca) {
        cargarModelos(selectedMarca);
      } else {
        limpiarModelos();
      }
    });
  })
  .catch((error) => console.error("Error al cargar las marcas:", error));

function limpiarModelos() {
  modelosSelect.innerHTML = '<option value="">Seleccione un modelo</option>';
}

function cargarModelos(marca) {
  limpiarModelos();

  fetch(`http://localhost:8888/modelos/${marca}`)
    .then((response) => response.text())
    .then((data) => {
      const modelos = data.split("\n");

      modelos.forEach((modelo) => {
        const option = document.createElement("option");
        option.value = modelo.trim();
        option.textContent = modelo.trim();
        modelosSelect.appendChild(option);
      });
    })
    .catch((error) => console.error("Error al cargar los modelos:", error));
}

modelosSelect.addEventListener("change", () => {
  const modelo = modelosSelect.value;
  if (modelo) {
    alert(`Modelo seleccionado: ${modelo}`);
  }
});