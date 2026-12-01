import type { Device } from "../types/device";

//Funcion para verificar elementos del main
export function getElement<T extends Element>(service: string, type: new () => T): T {
  const element = document.querySelector(service);
  if (!(element instanceof type)) {
    throw new Error(`No existe ningun elemento ${service} que sea una instancia de ${type}`);
  }
  return element;
}

//Funcion que crea titulos
export function createTitle(text: string): HTMLHeadElement {
  const h1 = document.createElement("h1");
  h1.textContent = text;
  return h1;
}


export function createSelect(): HTMLSelectElement {
  const select = document.createElement("select");
  select.name = "Aula";
  const aulas = ["Todas", "A12", "B04"];
  for (const a of aulas) {
    const option = document.createElement("option");
    option.value = a;
    option.textContent = a.toUpperCase().trim();
    select.append(option);
  }
  return select;
}

//Funcion que crea un formulario
export function createForm(): HTMLFormElement {
  const form = document.createElement("form");

  const inputCode = document.createElement("input");
  const inputRoom = document.createElement("input");

  inputCode.type = "text";
  inputRoom.type = "text";

  inputCode.required = true;
  inputRoom.required = true;

  inputCode.name = "code";
  inputRoom.name = "room";

  const submitButton = document.createElement("button");
  submitButton.type = "submit";
  submitButton.textContent = "Subir equipo";

  form.append(inputCode, inputRoom, submitButton);

  return form;
}


//Componente3: un <ul> vacio
export function createList(): HTMLUListElement {
  return document.createElement("ul");
}

//Component4: recibe un producto y devuelve si li bonito
export function createDeviceItem(device: Device, brokenDevice: (id: number) => void, deleteDevice: (id: number) => void): HTMLLIElement {
  const item = document.createElement("li");
  const text = document.createElement("span");
  if (device.broken) {
    text.textContent = `${device.code} · ${device.room} · AVERIADO`;
    text.style.color = "red";
  } else {
    text.textContent = `${device.code} · ${device.room}`;
  }

  const broken = document.createElement("button");
  broken.type = "button";
  broken.name = "broken";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Borrar";

  broken.addEventListener("click", () => brokenDevice(device.id));
  button.addEventListener("click", () => deleteDevice(device.id));

  item.append(text, broken, button);
  return item;
};

export function createResume(): HTMLLabelElement {
  return document.createElement("label");
}
