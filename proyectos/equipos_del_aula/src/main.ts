import { createDeviceItem, createForm, createList, createResume, createSelect, createTitle, getElement } from './components/dom';
import { initialDevices } from './services/initialDevices';
import type { AppState } from './types/device';

const app = getElement("#app", HTMLDivElement);

let state: AppState = { devices: initialDevices, search: "" };

const title = "Equipos";
const form = createForm();
const list = createList();
const select = createSelect();
const resume = createResume();



//DECLARACION DE FUNCIONES
function deleteGame(id: number): void {
  state = {
    ...state,
    devices: state.devices.filter(d => d.id !== id)
  };
  render();
};

function brokenDevice(id: number): void {
  state = {
    ...state,
    devices: state.devices.map(d => d.id === id ? { ...d, brok: !d.broken } : d)
  };
  render();
}

function render(): void {
  const text = state.search.trim().toLowerCase();
  const visible = state.devices.filter(d => d.code.toLowerCase().includes(text));

  resume.textContent = `Averiados ${state.devices.reduce((acc, d) => d.broken ? acc + 1 : acc, 0)} de ${state.devices.length}`;
  const items = visible.map(device => createDeviceItem(device, brokenDevice, deleteGame));

  list.replaceChildren(...items);
}
render();

app.append(createTitle(title), select, form, list, resume);
render();
