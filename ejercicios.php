<?php

// Función para leer entrada del usuario
function input($mensaje) {
    echo $mensaje;
    return trim(fgets(STDIN));
}

echo "=== EJERCICIOS PHP EN TERMINAL ===\n\n";

// 1. Suma de dos números
    echo "--- 1. Suma ---\n";
    $num1 = 1;
    $num2 = 2;
    $suma = $num1 + $num2;
    echo "Resultado: $num1 + $num2 = $suma\n\n";

// 2. Resta, multiplicación y división
    echo "--- 2. Resta, multiplicación y división ---\n";
    $a = 1;
    $b = 2;
    $resta = $a - $b;
    $multiplicacion = $a * $b;
    $division = $a / $b;
    
    echo "Resta: $a - $b = $resta\n";
    echo "Multiplicación: $a * $b = $multiplicacion\n";
    echo "División: $a / $b = $division\n\n";

// 3. Cuadrado y cubo (potencia)
    echo "--- 3. Cuadrado y cubo ---\n";
    $num = 2;
    $cuadrado = pow($num, 2);
    $cubo = pow($num, 3);
    echo "$num² = $cuadrado\n";
    echo "$num³ = $cubo\n\n";

/ 4. Celsius a Fahrenheit
    echo "--- 4. Convertir Celsius a Fahrenheit ---\n";
    $celsius = 25;
    $fahrenheit = ($celsius * 9/5) + 32;
    echo "$celsius °C = $fahrenheit °F\n\n";

// 5. Área de un triángulo
    echo "--- 5. Área de un triángulo ---\n";
    $base = 10;
    $altura = 5;
    $area = ($base * $altura) / 2;
    echo "Área = (base × altura)/2 = ($base × $altura)/2 = $area\n\n";

    echo "=== EJERCICIOS CON CONDICIONALES (if, else, elseif) ===\n\n";

// 6. Verificar si un número es par o impar
    echo "--- 6. Par o impar ---\n";
    $num = 7;
    if ($num % 2 == 0) {
        echo "El número $num es PAR.\n\n";
    } else {
        echo "El número $num es IMPAR.\n\n";
    }

// 7. Determinar si una persona es mayor de edad
    echo "--- 7. Mayor de edad ---\n";
    $edad = 19;
    if ($edad >= 18) {
        echo "La persona es MAYOR de edad.\n\n";
    } else {
        echo "La persona es MENOR de edad.\n\n";
    }

// 8. Comparar dos números y mostrar el mayor
    echo "--- 8. Comparar dos números ---\n";
    $n1 = 5;
    $n2 = 10;
    if ($n1 > $n2) {
        echo "El mayor es: $n1\n\n";
    } elseif ($n2 > $n1) {
        echo "El mayor es: $n2\n\n";
    } else {
        echo "Ambos números son iguales: $n1\n\n";
    }

// 9. Promedio de 3 notas y determinar si aprueba (>=3.0)
    echo "--- 9. Promedio de notas ---\n";
    $nota1 = 4.5;
    $nota2 = 3.0;
    $nota3 = 2.5;
    $promedio = ($nota1 + $nota2 + $nota3) / 3;
    echo "Promedio: " . round($promedio, 2) . "\n";
    if ($promedio >= 3.0) {
        echo "Estado: APROBADO\n\n";
    } else {
        echo "Estado: NO APROBADO\n\n";
    }

// 10. Validar contraseña (valor fijo "secreto123")
    echo "--- 10. Validar contraseña ---\n";
    $password_correcta = "secreto123";
    $password_ingresada = "hola_mundo"
    if ($password_ingresada === $password_correcta) {
        echo "Contraseña CORRECTA. Acceso permitido.\n\n";
    } else {
        echo "Contraseña INCORRECTA. Acceso denegado.\n\n";
    }

    echo "=== EJERCICIOS CON BUCLES FOR ===\n\n";

// 16. Imprimir números del 1 al 10
    echo "--- 16. Números del 1 al 10 ---\n";
    for ($i = 1; $i <= 10; $i++) {
        echo $i . " ";
    }
    echo "\n\n";

// 17. Mostrar la tabla de multiplicar de un número
    echo "--- 17. Tabla de multiplicar ---\n";
    $numero = 5; 
    for ($i = 1; $i <= 10; $i++) {
        $producto = $numero * $i;
        echo "$numero × $i = $producto\n";
    }
    echo "\n";

// 18. Sumar los números del 1 al 100
    echo "--- 18. Suma de 1 a 100 ---\n";
    $suma = 0;
    for ($i = 1; $i <= 100; $i++) {
        $suma += $i;
    }
    echo "La suma de los números del 1 al 100 es: $suma\n\n";

// 19. Mostrar solo números pares del 1 al 50
    echo "--- 19. Números pares del 1 al 50 ---\n";
    for ($i = 1; $i <= 50; $i++) {
        if ($i % 2 == 0) {
            echo $i . " ";
        }
    }
    echo "\n\n";

// 20. Contador regresivo de 10 a 1
    echo "--- 20. Contador regresivo (10 a 1) ---\n";
    for ($i = 10; $i >= 1; $i--) {
        echo $i . " ";
    }
    echo "\n\n";

    echo "=== EJERCICIOS CON BUCLES WHILE ===\n\n";

// 21. Pedir números hasta que el usuario ingrese 0
    echo "--- 21. Pedir números hasta 0 ---\n";
    echo "Ingrese números (0 para terminar):\n";
    $numero = -1; // inicializar con algo distinto de 0
    while ($numero != 0) {
        $numero = (int) input("Número: ");
        if ($numero != 0) {
            echo "  Ingresaste: $numero\n";
        }
    }
    echo "Has ingresado 0. Programa terminado.\n\n";

// 22. Mostrar números del 1 al 20 usando while
    echo "--- 22. Números del 1 al 20 (while) ---\n";
    $i = 1;
    while ($i <= 20) {
        echo $i . " ";
        $i++;
    }
    echo "\n\n";

// 23. Sumar números hasta que la suma supere 100
    echo "--- 23. Sumar números hasta superar 100 ---\n";
    $suma = 0;
    $contador = 0;
    while ($suma <= 100) {
        $num = 5
        $suma += $num;
        $contador++;
        echo "  Suma parcial: $suma\n";
    }
    echo "¡La suma superó 100! Total: $suma después de $contador números.\n\n";

// 24. Validar contraseña hasta que sea correcta
    echo "--- 24. Validar contraseña (hasta acertar) ---\n";
    $password_correcta = "secreto123";
    $intentos = 0;
    $password_ingresada = "hola_mundo";
    while ($password_ingresada !== $password_correcta) {
        $password_ingresada = "hola_mundo"
        $intentos++;
        if ($password_ingresada !== $password_correcta) {
            echo "  Contraseña incorrecta. Intento $intentos.\n";
        }
    }
    echo "✅ ¡Contraseña correcta! Acceso concedido después de $intentos intentos.\n\n";

// EJERCICIO 25: CONTAR NÚMEROS MAYORES A 10 ===\n";
    echo "--- 25. Contar cuántos números son mayores a 10 ---\n";
    $cantidad = 5; // Puedes cambiar esta cantidad para probar con más o menos números  
    $mayores10 = 0;
    for ($i = 1; $i <= $cantidad; $i++) {
        $num = (float) input("Número $i: ");
        if ($num > 10) {
            $mayores10++;
        }
    }
    echo "Cantidad de números mayores a 10: $mayores10\n\n";

    echo "=== EJERCICIOS CON ARREGLOS (LISTAS) ===\n\n";

// 26. Crear un arreglo de 5 nombres y mostrarlos
    echo "--- 26. Arreglo de 5 nombres ---\n";
    $nombres = ["Ana", "Luis", "Carlos", "María", "José"];
    echo "Nombres en el arreglo:\n";
    foreach ($nombres as $index => $nombre) {
        echo ($index + 1) . ". $nombre\n";
    }
    echo "\n";

// 27. Recorrer un arreglo con foreach
    echo "--- 27. Recorrer con foreach ---\n";
    $frutas = ["Manzana", "Pera", "Uva", "Naranja", "Fresa"];
    echo "Lista de frutas:\n";
    foreach ($frutas as $fruta) {
        echo "- $fruta\n";
    }
    echo "\n";

// 28. Buscar un elemento dentro de un arreglo
    echo "--- 28. Buscar un elemento en un arreglo ---\n";
    $colores = ["rojo", "azul", "verde", "amarillo", "negro"];
    $buscar = "rojo"
    if (in_array($buscar, $colores)) {
        $posicion = array_search($buscar, $colores);
        echo "✅ El color '$buscar' SÍ se encuentra en el arreglo (posición " . ($posicion + 1) . ").\n";
    } else {
        echo "❌ El color '$buscar' NO está en el arreglo.\n";
    }
    echo "\n";

// 29. Calcular el promedio de un arreglo de números
    echo "--- 29. Promedio de un arreglo de números ---\n";
    $numeros = [15, 20, 35, 40, 50];
    $suma = array_sum($numeros);
    $promedio = $suma / count($numeros);
    echo "Arreglo: " . implode(", ", $numeros) . "\n";
    echo "Suma: $suma, Cantidad: " . count($numeros) . "\n";
    echo "Promedio: " . round($promedio, 2) . "\n\n";

// 30. Ordenar un arreglo de menor a mayor
    echo "--- 30. Ordenar arreglo de menor a mayor ---\n";
    $desordenado = [8, 3, 10, 1, 5, 7];
    echo "Arreglo original: " . implode(", ", $desordenado) . "\n";
    sort($desordenado);
    echo "Arreglo ordenado (ascendente): " . implode(", ", $desordenado) . "\n\n";


?>