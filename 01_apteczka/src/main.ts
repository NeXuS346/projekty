const nazwaInput = document.getElementById("nazwaInput") as HTMLInputElement;
const iloscInput = document.getElementById("iloscInput") as HTMLInputElement;
const dataInput = document.getElementById("dataInput") as HTMLInputElement;
const dodajButton = document.getElementById("dodajButton") as HTMLButtonElement;
const listaLekow = document.getElementById("listaLekow") as HTMLDivElement;

class Lek {
  id: number;
  nazwa: string;
  ilosc: number;
  dataWaznosci: string;

  constructor(id: number, nazwa: string, ilosc: number, dataWaznosci: string) {
    this.id = id;
    this.nazwa = nazwa;
    this.ilosc = ilosc;
    this.dataWaznosci = dataWaznosci;
  }

  render(): HTMLElement {
    const div = document.createElement("div");
    div.className = "lek";
    div.textContent = `${this.nazwa} - ilość: ${this.ilosc}, ważny do: ${this.dataWaznosci}`;
    return div;
  }
}

const leki: Lek[] = [];
let nastepneId = 1;

function odswiezListe(): void {
  listaLekow.innerHTML = "";
  for (const lek of leki) {
    listaLekow.appendChild(lek.render());
  }
}

dodajButton.addEventListener("click", () => {
  const lek = new Lek(
    nastepneId++,
    nazwaInput.value,
    Number(iloscInput.value),
    dataInput.value
  );

  leki.push(lek);
  odswiezListe();

  nazwaInput.value = "";
  iloscInput.value = "";
  dataInput.value = "";
});