import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Barco } from '../../interfaces/barco';

@Component({
  selector: 'app-board',
  imports: [CommonModule],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css']
})

export class BoardComponent implements OnInit {
  tableroJugador: string[][] = [];
  tableroOrdenador: string[][] = [];
  mensaje: string = 'Dispara!';
  celdaTocadaX: number = 99; //Inicializar variable a un número fuera del tablero
  celdaTocadaY: number = 99;
  celdaTocadaXInicial: number = 99;
  celdaTocadaYInicial: number = 99;
  celdasDisponibles: [number, number][] = []; // Celdas disponibles para que el ordenador realice disparos
  direccion: number = 0;
  vueltaInicioDespuesTocado: boolean = false;
  direccionXguardado: boolean = false;
  direccionYguardado: boolean = false;



  // Se define la flota con tamaños variados y todos sin colocar inicialmente
  // Se inicializa cada parte como no tocada
  barcosJugador: Barco[] = [
    { tamano: 4, tocado: [false, false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 3, tocado: [false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 2, tocado: [false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 1, tocado: [false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 1, tocado: [false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 1, tocado: [false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 2, tocado: [false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 2, tocado: [false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 3, tocado: [false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 4, tocado: [false, false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' }
  ];

  barcosOrdenador: Barco[] = [
    { tamano: 4, tocado: [false, false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 3, tocado: [false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 2, tocado: [false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 1, tocado: [false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 1, tocado: [false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 1, tocado: [false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 2, tocado: [false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 2, tocado: [false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 3, tocado: [false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' },
    { tamano: 4, tocado: [false, false, false, false], hundido: false, posX: -1, posY: -1, orientacion: 'horizontal' }
  ];

  esTurnoJugador: boolean = true;
  juegoTerminado: boolean = false;

  ngOnInit(): void {
    this.crearTableros();
    this.colocarBarcos();
    this.inicializarCeldasDisponibles();
  }

  inicializarCeldasDisponibles() {
    this.celdasDisponibles = [];
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        this.celdasDisponibles.push([i, j]);
      }
    }
  }

  crearTableros() {
    this.tableroJugador = this.iniciarTablero();
    this.tableroOrdenador = this.iniciarTablero();
  }

  // Devuelve un tablero 10x10 lleno de "agua"
  iniciarTablero(): string[][] {
    let tablero = [];
    for (let i = 0; i < 10; i++) {
      let fila = [];
      for (let j = 0; j < 10; j++) {
        fila.push('agua');
      }
      tablero.push(fila);
    }
    return tablero;
  }

  colocarBarcos() {
    this.colocarBarcosJugador();
    this.colocarBarcosOrdenador();
  }

  colocarBarcosJugador() {
    for (let barco of this.barcosJugador) {
      this.colocarBarco(this.tableroJugador, barco.tamano, barco);
    }
  }

  colocarBarcosOrdenador() {
    for (let barco of this.barcosOrdenador) {
      this.colocarBarco(this.tableroOrdenador, barco.tamano, barco);
    }
  }

  // Se coloca un barco de forma aleatoria y válida en el tablero
  colocarBarco(tablero: string[][], tamano: number, barco: any) {
    let colocado = false;
    while (!colocado) {
      const orientacion = Math.random() < 0.5 ? 'horizontal' : 'vertical';
      const x = Math.floor(Math.random() * 10);
      const y = Math.floor(Math.random() * 10);

      if (this.esPosicionValida(tablero, x, y, tamano, orientacion)) {
        barco.posX = x;
        barco.posY = y;
        barco.orientacion = orientacion;

        // Se marca el barco en el tablero
        for (let i = 0; i < tamano; i++) {
          if (orientacion === 'horizontal') {
            tablero[x][y + i] = 'barco';
          } else {
            tablero[x + i][y] = 'barco';
          }
        }
        colocado = true;
      }
    }
  }

  // Verifica si una posición es válida para colocar un barco
  // Debe de estar dentro del tablero y distante de una celda de otro barco
  esPosicionValida(tablero: string[][], x: number, y: number, tamano: number, orientacion: string): boolean {
    if (orientacion === 'horizontal' && y + tamano > 10) return false;
    if (orientacion === 'vertical' && x + tamano > 10) return false;

    // Se revisa que no haya otro barco en la zona o en las celdas adyacentes
    for (let i = 0; i < tamano; i++) {
      let posX = orientacion === 'horizontal' ? x : x + i;
      let posY = orientacion === 'vertical' ? y : y + i;

      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const nx = posX + dx;
          const ny = posY + dy;

          if (nx >= 0 && nx < 10 && ny >= 0 && ny < 10 && tablero[nx][ny] === 'barco') {
            return false; // Si hay otro barco cerca, se invalida la posición
          }
        }
      }
    }
    return true;
  }

  // Lógica del disparo del jugador sobre el tablero del ordenador
  disparar(x: number, y: number) {
    if (this.esTurnoJugador && !this.juegoTerminado) {
      if (this.tableroOrdenador[x][y] === 'barco') {
        this.tableroOrdenador[x][y] = 'barco_tocado';
        this.mensaje = "¡Tocado!";

        // Se busca el barco afectado para marcar la parte correspondiente como tocada
        for (let barco of this.barcosOrdenador) {
          if (this.coordenadasBarco(barco, x, y)) {
            const index = this.obtenerIndiceDeTocado(barco, x, y);
            if (index !== -1) {
              barco.tocado[index] = true; // Marca la celda del barco como tocada
            }

            // Si todas las partes están tocadas, se marca como hundido
            if (barco.tocado.every(t => t === true)) {
              barco.hundido = true; // Marcar como hundido
              this.mensaje = "¡Barco hundido!";

              // Se obtienen coordenadas del barco 
              const coords = this.obtenerCoordenadasBarco(barco);

              // Marcar barco como hundido en el tablero
              for (let [bx, by] of coords) {
                this.tableroOrdenador[bx][by] = 'barco_hundido';
              }
            }
            break; // Se sale del ciclo una vez que encontramos el barco tocado
          }
        }

      } else if (this.tableroOrdenador[x][y] === 'agua') {
        this.tableroOrdenador[x][y] = 'agua_tocado'; // Se marca la celda como agua tocada
        this.mensaje = "¡Agua!";
      }

      this.verificarVictoria();
      this.cambiarTurno();
    }
  }

  // Determina el índice dentro del barco que ha sido impactado
  obtenerIndiceDeTocado(barco: Barco, x: number, y: number): number {
    for (let i = 0; i < barco.tamano; i++) {
      let posX = barco.orientacion === 'horizontal' ? barco.posX : barco.posX + i;
      let posY = barco.orientacion === 'vertical' ? barco.posY : barco.posY + i;

      if (posX === x && posY === y) {
        return i; // Retorna el índice de la celda tocada
      }
    }
    return -1; // Retorna -1 si no se encontró el toque
  }

  // Función que verifica si las coordenadas (x, y) pertenecen a un barco
  coordenadasBarco(barco: Barco, x: number, y: number): boolean {
    for (let i = 0; i < barco.tamano; i++) {
      let posX = barco.orientacion === 'horizontal' ? barco.posX : barco.posX + i;
      let posY = barco.orientacion === 'vertical' ? barco.posY : barco.posY + i;

      // Si alguna parte del barco coincide con las coordenadas, se retorna verdadero
      if (posX === x && posY === y) {
        return true; // Las coordenadas coinciden con una parte del barco
      }
    }
    return false; // Las coordenadas no coinciden con ninguna parte del barco
  }

  // Función para verificar si todos los barcos están hundidos
  verificarVictoria() {
    // Se verifiva si el jugador ha hundido todos los barcos del ordenador
    if (this.todosLosBarcosDestruidos(this.barcosOrdenador)) {
      this.juegoTerminado = true;
    }
    // Se verifca si el ordenador ha hundido todos los barcos del jugador
    else if (this.todosLosBarcosDestruidos(this.barcosJugador)) {
      this.juegoTerminado = true;
      this.mostrarBarcosTrasVictoria();
    }
  }

  // Se revisa si todos los barcos de una lista están marcados como hundidos
  todosLosBarcosDestruidos(barcos: any[]): boolean {
    // Se itera sobre todos los barcos y verificamos si alguno no está hundido
    for (let barco of barcos) {
      if (!barco.hundido) {
        return false; // Si se encuentra un barco que no está hundido, retornamos false
      }
    }
    return true; // Si todos los barcos están hundidos, retornamos true
  }

  cambiarTurno() {
    this.esTurnoJugador = !this.esTurnoJugador;
    if (!this.esTurnoJugador && !this.juegoTerminado) {
      setTimeout(() => this.disparoOrdenador(), 1000);
    }
  }

  // Lógica del disparo automático del ordenador
  disparoOrdenador() {
    if (this.celdasDisponibles.length === 0) {
      this.inicializarCeldasDisponibles();
    }

    let disparoRealizado = false;
    let x = -1;
    let y = -1;
    let opX = -1;
    let opY = -1;

    // Se realiza un disparo en una posicion aleatoria ni no hay tocado
    if (this.celdaTocadaX === 99) {
      [x, y] = this.obtenerCoordenadaAleatoria();
      disparoRealizado = true;
      this.disparo(x, y);
    }

    // Se repite hasta que se haga un disparo válido
    while (!disparoRealizado && this.celdasDisponibles.length > 0) {
      // Si hay guardado un barco tocado, se realizan disparos en las celdas adyacente
      if (this.celdaTocadaX !== 99) {

        let direcciones = [
          { dx: 0, dy: 1 },  // Derecha
          { dx: 1, dy: 0 },  // Abajo
          { dx: 0, dy: -1 }, // Izquierda
          { dx: -1, dy: 0 }  // Arriba
        ];

        //Si existen dos celdas tocadas del mismo barco se averigua esa dirección
        if (this.celdaTocadaXInicial !== 99 && this.celdaTocadaYInicial !== this.celdaTocadaY) {
          //console.log("Distintos los dos disparos");

          //Si está los dos tocados en el mismo eje x 
          if (this.celdaTocadaXInicial === this.celdaTocadaX) {
            //console.log("Son iguales las coordenadas x y distintas las y");

            // Se continua los disparos sobre la coordenada x en las dos direcciones
            opX = this.celdaTocadaX;
            opY = this.celdaTocadaY + direcciones[this.direccion].dy;
            this.direccionXguardado = true;
            //console.log(opX, opY);
          }

        } else if (this.celdaTocadaXInicial !== 99 && this.celdaTocadaXInicial !== this.celdaTocadaX) {
          //console.log("Distintos los dos disparos 2 opción");

          if (this.celdaTocadaYInicial === this.celdaTocadaY) {
            //console.log("Son iguales las coordenadas y e distintas las x");
            opX = this.celdaTocadaX + direcciones[this.direccion].dx;
            opY = this.celdaTocadaY;
            this.direccionYguardado = true;
            //console.log(opX, opY);
          }

        } else {
          /*La situación es que se ha llegado al borde de un barco pero sin hundirlo.
            Se vuelve a la primera celda tocada y continuamos con la dirección guardada*/
          if (this.vueltaInicioDespuesTocado) {
            if (this.direccionXguardado) {
              opX = this.celdaTocadaX;
              opY = this.celdaTocadaY + direcciones[this.direccion].dy;
            } else if (this.direccionYguardado) {
              opX = this.celdaTocadaX + direcciones[this.direccion].dx;
              opY = this.celdaTocadaY;
            }
          } else {
            //Si no hay dos celdas tocadas
            opX = this.celdaTocadaX + direcciones[this.direccion].dx;
            opY = this.celdaTocadaY + direcciones[this.direccion].dy;
          }
        }
        //console.log(opX, opY);
        if (
          opX >= 0 && opX < 10 &&
          opY >= 0 && opY < 10 &&
          (this.tableroJugador[opX][opY] === 'barco_tocado' || this.tableroJugador[opX][opY] === 'agua_tocado')
        ) {
          //Si las coordenadas estan disparadas anteriormente o fuera del tablero cambiamos de dirección
          this.direccion++;
          //Si se han disparado en todas direcciones se vuelve a la posición inicial
          if (this.direccion === 4) {
            this.celdaTocadaX = this.celdaTocadaXInicial;
            this.celdaTocadaY = this.celdaTocadaYInicial;
            this.direccion = 0;
            this.vueltaInicioDespuesTocado = true;
          }
        } else {
          //Se verifica que está dentro del tablero
          if (
            opX >= 0 && opX < 10 &&
            opY >= 0 && opY < 10) {
            disparoRealizado = true;
            //console.log("Disparado en la direccion " + this.direccion);
            this.direccion++;

            //Se verifica si quedan mas direcciones
            if (this.direccion === 4) {
              this.celdaTocadaX = this.celdaTocadaXInicial;
              this.celdaTocadaY = this.celdaTocadaYInicial;
              this.direccion = 0;
              this.vueltaInicioDespuesTocado = true;
            }
            this.disparo(opX, opY);
          } else {
            //Si las coordenadas están fuera del tablero se pasa a la siguiente dirección
            this.direccion++;
          }
        }
      }
    }
  }

  comprobarSiBarcoHundido(x: number, y: number) {
    // Se busca el barco impactado
    for (let barco of this.barcosJugador) {
      if (this.coordenadasBarco(barco, x, y)) {
        const index = this.obtenerIndiceDeTocado(barco, x, y);
        if (index !== -1) {
          barco.tocado[index] = true;
        }
        // Si está completamente tocado, se marca como hundido
        if (barco.tocado.every(t => t === true)) {
          barco.hundido = true;
          this.mensaje = "¡Barco hundido!";

          // Se obtienen coordenadas del barco para eliminar celdas adyacentes
          const coords = this.obtenerCoordenadasBarco(barco);

          // Marcar como agua alrededor
          for (let [bx, by] of coords) {
            this.tableroJugador[bx][by] = 'barco_hundido';
            for (let dx = -1; dx <= 1; dx++) {
              for (let dy = -1; dy <= 1; dy++) {
                const nx = bx + dx;
                const ny = by + dy;
                if (
                  nx >= 0 && nx < 10 &&
                  ny >= 0 && ny < 10 &&
                  (this.tableroJugador[nx][ny] === 'agua' || this.tableroJugador[nx][ny] === 'agua_tocado')
                ) {
                  //this.tableroJugador[nx][ny] = 'agua_tocado';
                  this.eliminarCeldaDisponible(nx, ny);
                }
              }
            }
          }

          // Se reinicia el seguimiento del barco
          this.celdaTocadaX = 99;
          this.celdaTocadaY = 99;
          this.celdaTocadaXInicial = 99;
          this.celdaTocadaYInicial = 99;
          this.vueltaInicioDespuesTocado = false;
          this.direccionXguardado = false;
          this.direccionYguardado = false;
        }
        break;// Se detiene la búsqueda al encontrar el barco impactado
      }
    }
  }

  //Método disparo
  disparo(x: number, y: number) {
    // Se procesa el disparo 
    if (this.tableroJugador[x][y] === 'agua') {
      this.tableroJugador[x][y] = 'agua_tocado';
      this.mensaje = "¡Agua!";
      setTimeout(() => {
        this.tableroJugador[x][y] = 'agua';
      }, 1000);

    }
    if (this.tableroJugador[x][y] === 'barco') {
      this.tableroJugador[x][y] = 'barco_tocado';
      this.mensaje = "¡Tocado!";
      //Si es tocado por primera vez se guarda las coordenadas iniciales
      if (this.celdaTocadaXInicial === 99) {
        this.celdaTocadaXInicial = x;
        this.celdaTocadaYInicial = y;
        this.celdaTocadaX = x;
        this.celdaTocadaY = y;
      }
      // Si no es la primera vez que ha sido tocado se guarda como posición para buscar alrededor
      if (this.celdaTocadaXInicial !== 99) {
        this.celdaTocadaX = x;
        this.celdaTocadaY = y;
        this.direccion = 0;
      }
      this.comprobarSiBarcoHundido(x, y);

    }
    // Se elimina la celda disparada de la lista disponible
    this.eliminarCeldaDisponible(x, y);
    this.verificarVictoria();
    this.cambiarTurno();
  }

  // Devuelve una celda aleatoria de las disponibles
  obtenerCoordenadaAleatoria(): [number, number] {
    const index = Math.floor(Math.random() * this.celdasDisponibles.length);
    return this.celdasDisponibles[index];
  }
  // Elimina una celda del listado de disponibles para disparar
  eliminarCeldaDisponible(x: number, y: number) {
    this.celdasDisponibles = this.celdasDisponibles.filter(coord => !(coord[0] === x && coord[1] === y));
  }
  // Retorna todas las coordenadas que ocupa un barco
  obtenerCoordenadasBarco(barco: Barco): [number, number][] {
    const coords: [number, number][] = [];
    for (let i = 0; i < barco.tamano; i++) {
      const x = barco.orientacion === 'horizontal' ? barco.posX : barco.posX + i;
      const y = barco.orientacion === 'horizontal' ? barco.posY + i : barco.posY;
      coords.push([x, y]);
    }
    return coords;
  }
  // Cuenta la cantidad de barcos no hundidos del ordenador, clasificados por tamaño
  contarBarcosNoHundidos() {
    let barcosDe4 = 0;
    let barcosDe3 = 0;
    let barcosDe2 = 0;
    let barcosDe1 = 0;

    this.barcosOrdenador.forEach(barco => {
      if (!barco.hundido) {
        switch (barco.tamano) {
          case 4:
            barcosDe4++;
            break;
          case 3:
            barcosDe3++;
            break;
          case 2:
            barcosDe2++;
            break;
          case 1:
            barcosDe1++;
            break;
        }
      }
    });

    return { barcosDe4, barcosDe3, barcosDe2, barcosDe1 };
  }

  contarBarcosNoHundidosOrdenador() {
    let barcosOrdenadorDe4 = 0;
    let barcosOrdenadorDe3 = 0;
    let barcosOrdenadorDe2 = 0;
    let barcosOrdenadorDe1 = 0;

    this.barcosJugador.forEach(barco => {
      if (!barco.hundido) {
        switch (barco.tamano) {
          case 4:
            barcosOrdenadorDe4++;
            break;
          case 3:
            barcosOrdenadorDe3++;
            break;
          case 2:
            barcosOrdenadorDe2++;
            break;
          case 1:
            barcosOrdenadorDe1++;
            break;
        }
      }
    });

    return { barcosOrdenadorDe4, barcosOrdenadorDe3, barcosOrdenadorDe2, barcosOrdenadorDe1 };
  }

  actualizarListaBarcos() {
    this.contarBarcosNoHundidos();
    this.contarBarcosNoHundidosOrdenador();
  }

  iniciarNuevoJuego() {
    window.location.reload();
  }

  mostrarBarcosTrasVictoria() {
    //Barcos del ordenador que no están hundidos
    for (let barco of this.barcosOrdenador) {
      // Si está completamente tocado, no hay nada que mostrar
      if (barco.tocado.every(t => t === true)) {
        barco.hundido = true;
      } else {
        // Se obtienen coordenadas del barco 
        const coords = this.obtenerCoordenadasBarco(barco);

        // Se marca los trozos o barcos que no han sido tocado
        for (let [bx, by] of coords) {
          if (this.tableroOrdenador[bx][by] === 'barco_tocado') {
          } else {
            this.tableroOrdenador[bx][by] = 'barco_flotando';
          }
        }
      }
    }
  }
}

