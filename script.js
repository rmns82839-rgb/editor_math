// Obtener la interfaz de MathQuill versión 2.
const MQ = MathQuill.getInterface(2);

// Función que se ejecuta una vez que el DOM está cargado
document.addEventListener('DOMContentLoaded', function() {
    
    const mathFieldSpan = document.getElementById('editable-math');
    const latexOutput = document.getElementById('latex-output');

    // Inicializar el campo de MathQuill
    const mathField = MQ.MathField(mathFieldSpan, {
        spaceBehavesAs: '\\,', 
        autoCommands: 'sqrt sum frac int',
        
        handlers: {
            edit: function(mathField) { 
                // Esta es la única forma confiable de obtener el LaTeX
                const latex = mathField.latex(); 
                latexOutput.textContent = latex;
            }
        }
    });

    // 1. Establecer una ecuación inicial de ejemplo (ejemplo de fracción)
    mathField.latex('\\frac{x+1}{2} = 5');
    
    // 2. Forzar el foco para que puedas escribir de inmediato
    mathField.focus(); 
    
    // 3. Ejecutar el manejador 'edit' una vez para que la salida LaTeX inicial se muestre
    // Nota: ¡Ya no usamos .trigger('input') de jQuery!
    mathField.el().dispatchEvent(new Event('input')); 
    
    // Si la línea de arriba da error (porque .el() sigue siendo jQuery en algunos casos),
    // descomenta la siguiente línea y comenta la anterior.
    // mathField.el().trigger('input'); 
    
    // Alternativa más simple para asegurar la salida inicial:
    // Hacemos el callback del handler manualmente
    // mathField.config.handlers.edit(mathField);
});
