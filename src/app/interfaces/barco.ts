export interface Barco {
    tamano: number;
    tocado: boolean[]; // Arreglo que indica qué partes del barco han sido tocadas
    hundido: boolean;  // Estado que indica si el barco ha sido completamente hundido
    posX: number;      // Coordenada X inicial del barco
    posY: number;      // Coordenada Y inicial del barco
    orientacion: 'horizontal' | 'vertical'; // Orientación del barco en el tablero
}
