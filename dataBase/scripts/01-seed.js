/**
 * @fileoverview Carga los equipos, partes y usuarios iniciales de forma repetible en MongoDB.
 */

// Muestra de mantenimiento eléctrico . Los identificadores fijos permiten repetir la carga.
const locations = [
    {"center": "HORNO CUCHARA 2", "installation": "CCM", "machine": "PLC", "component": "PROCESADORA"},
    {"center": "COMUNES ACERIA", "installation": "CIRCUITO CARGA MICROALEADOS", "machine": "F43", "component": "VIBRADOR"},
    {"center": "HORNO CUCHARA", "installation": "VOLTEADOR LADO SESTAO", "machine": "EQUIPO ELECTRICO", "component": "PLC"},
    {"center": "HORNO CUCHARA 2", "installation": "CARRO 2", "machine": "POSICIONAMIENTO", "component": "LIMTADOR COLADA"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 9", "machine": "MOTOR ASPIRACIÓN 1  (22)", "component": ""},
    {"center": "NOTAS VARIAS", "installation": "NOTAS VARIAS", "machine": "NOTAS VARIAS", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "CATFIS", "machine": "ACCIONAMIENTO CATFIS", "component": ""},
    {"center": "HORNO CUCHARA 1", "installation": "CARRO 2", "machine": "ALIMENTACIÓN", "component": "MANGUERA 1"},
    {"center": "SUB. ELECTRICA", "installation": "TRANSFORMADORES", "machine": "TRANSFORMADOR SERVICIOS", "component": "CAMBIADOR DE TOMAS"},
    {"center": "HORNO CUCHARA", "installation": "CD-02", "machine": "GRUA CD-02", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "INYECCION CARBON", "machine": "INYECCIÓN 2", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 1", "component": "ELECTRODO  1"},
    {"center": "HORNO ARCO 1", "installation": "INYECCION DE GASES", "machine": "HORNO", "component": "INYECTOR 2"},
    {"center": "HORNO CUCHARA 2", "installation": "CARRO 2", "machine": "ACCIONAMIENTO", "component": ""},
    {"center": "COMUNES ACERIA", "installation": "VARIOS COMUNES ACERÍA", "machine": "C.C.M. ADITIVOS", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "INYECCION DE GASES", "machine": "HORNO", "component": "CAJA DE AGUA I 2"},
    {"center": "HORNO CUCHARA", "installation": "CD-02", "machine": "SISTEMAS AUXILIARES", "component": "RELÉ MAESTRO 1KA1"},
    {"center": "COMUNES ACERIA", "installation": "CIRCUITO CARGA A SILO DE FERROS", "machine": "D4", "component": "DETECTORES DE POSICIÓN"},
    {"center": "HORNO CUCHARA 2", "installation": "CIRCUITO DE ALTA 30KV", "machine": "CELDA DE MANIOBRA", "component": "RELE IT 400"},
    {"center": "HORNO ARCO 1", "installation": "CATFIS", "machine": "MEDIDA DE TEMPERATURA CATFIS", "component": "CAÑA"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 1", "machine": "CODO MÓVIL                  (06)", "component": "LIMITADOR POSICIONADO"},
    {"center": "HORNO CUCHARA", "installation": "CD-02", "machine": "OTROS", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "CIRCUITO DE ALTA 30 KV", "machine": "CELDA DE ENTRADA", "component": "DISYUNTOR"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 8", "machine": "VENTILADOR 3 (27)", "component": "VIBRACIÓN MOTOR"},
    {"center": "PLANTA DE AGUAS", "installation": "TRANSPORTE DE MUESTRAS", "machine": "LINEA 1. HORNO ELECTRICO 1", "component": "VALVULA INVERSORA"},
    {"center": "HORNO ARCO 1", "installation": "CCM", "machine": "PLC", "component": "ENTRADAS DIGITALES BL0010"},
    {"center": "HORNO ARCO 1", "installation": "RECTIFICADORES", "machine": "RECTIFICADOR 2", "component": ""},
    {"center": "HORNO CUCHARA 1", "installation": "CIRCUITO DE ALTA 30KV", "machine": "CELDA DE MANIOBRA", "component": "DISYUNTOR"},
    {"center": "PLANTA DE AGUAS", "installation": "TRANSPORTE DE MUESTRAS", "machine": "LINEA 1. HORNO ELECTRICO 1", "component": "DTECTORES DE PASO"},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "GRUA AB-01", "component": ""},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 9", "machine": "MOTOR ASPIRACIÓN 1  (22)", "component": "MOTOR"},
    {"center": "HORNO CUCHARA 2", "installation": "CIRCUITO DE ALTA 30KV", "machine": "CELDA DE MANIOBRA", "component": "DISYUNTOR"},
    {"center": "HORNO ARCO 1", "installation": "SECADOR DE CHATARRA", "machine": "S. CAPTACION DE HUMOS", "component": "VALVULA (4.3)"},
    {"center": "SUB. ELECTRICA", "installation": "BARRA SERVICIOS", "machine": "CELDA 30 ENTRADA TRAFO SERVICIOS", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "VARIOS HORNO ELECTRICO Nº1", "machine": "OTROS", "component": ""},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "SISTEMAS AUXILIARES", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "CCM", "machine": "ECU", "component": "ORDENADOR PC"},
    {"center": "HORNO ARCO 1", "installation": "CCM", "machine": "PLC", "component": ""},
    {"center": "COMUNES ACERIA", "installation": "SILOS DE FERROS", "machine": "SILO 16", "component": "SENSOR ULTRASONIDOS"},
    {"center": "COMUNES ACERIA", "installation": "SILOS DE FERROS", "machine": "SILO 17", "component": "T. ULTRASONIDOS"},
    {"center": "HORNO ARCO 1", "installation": "CCM", "machine": "PLC", "component": "MODULO BITBUS BL0100"},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 2", "component": "ELECTRODO  2"},
    {"center": "HORNO ARCO 1", "installation": "SECADOR DE CHATARRA", "machine": "EQUIPO ELECTRICO", "component": "VARIADOR DE FRECUENCIA U2"},
    {"center": "COMUNES ACERIA", "installation": "CIRCUITO CARGA A HC1 Y C1", "machine": "TR-1", "component": "ELECTROVALVULAS"},
    {"center": "HORNO ARCO 1", "installation": "VARIOS HORNO ELECTRICO Nº1", "machine": "SALA DE CONTROL", "component": ""},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 8", "machine": "FILTRO 4 (06)", "component": "MOTOR EXTRACTOR POLVO"},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 1", "component": "AISLAMIENTOS"},
    {"center": "HORNO CUCHARA 1", "installation": "CIRCUITO DE ALTA 30KV", "machine": "CELDA DE MANIOBRA", "component": ""},
    {"center": "HORNO ARCO 2", "installation": "CIRCUITO DE ALTA 30 KV", "machine": "CELDA DE MANIOBRA", "component": "DISYUNTOR"},
    {"center": "HORNO CUCHARA", "installation": "POLIPASTO 3  REP. CUCHARAS", "machine": "EQUIPO ELECTRICO", "component": ""},
    {"center": "HORNO CUCHARA 1", "installation": "MÁQUINA DE HILO", "machine": "MAQUINA HILO HC1", "component": "INDUCTIVO CONTADOR L1"},
    {"center": "HORNO ARCO 1", "installation": "CIRCUITO DE ALTA 30 KV", "machine": "CELDA DE MANIOBRA", "component": "DISYUNTOR"},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "POLIPASTO", "component": "MOTOR 1 TRANSLACIÓN"},
    {"center": "HORNO ARCO 1", "installation": "RECTIFICADORES", "machine": "RECTIFICADOR 1", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "C. ELECTRICO DE POTENCIA DE C.C", "machine": "CABLES REFRIGERADOS E. FONDO", "component": ""},
    {"center": "HORNO CUCHARA 2", "installation": "CIRCUITO DE ALTA 30KV", "machine": "TRANSFORMADOR DE 30 KV", "component": ""},
    {"center": "SUB. ELECTRICA", "installation": "AUXILIARES", "machine": "ALIMENTACIONES B.T", "component": ""},
    {"center": "DEPURACION HUMOS", "installation": "CCM _9", "machine": "CCM DEPURACION NUEVA", "component": ""},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "POLIPASTO", "component": "CABLES ECOS.DE CORTINA"},
    {"center": "HORNO CUCHARA", "installation": "CALENTADOR HE1", "machine": "PILOTO", "component": "ESTABILIZADOR DE PRESION"},
    {"center": "HORNO CUCHARA", "installation": "SECADOR 3", "machine": "EQUIPO ELECTRICO", "component": "SONDA DE TEMPERATURA"},
    {"center": "HORNO ARCO 1", "installation": "CUBA PANELABLE", "machine": "PANEL 1", "component": "PT100"},
    {"center": "HORNO CUCHARA 2", "installation": "EQUIPO HIDRAULICO", "machine": "BOMBA 1", "component": ""},
    {"center": "PLANTA DE AGUAS", "installation": "RED DE AIRE COMPRIMIDO", "machine": "COMPRESOR ZR-04 Nº 6", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "BOVEDA", "machine": "TEMPERATURAS  PANELES", "component": "PT 8"},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 4", "component": "PT 100 RETORNO AGUA"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 8", "machine": "T. NEUMATICO (23)", "component": "MOTOR T. NEUMÁTICO 1"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 8", "machine": "VENTILADOR 1 (25)", "component": "MOTOR VENTILADOR"},
    {"center": "HORNO ARCO 1", "installation": "CCM", "machine": "PLC SIMATIC S7-400", "component": "CPU"}
];

const reports = [
    {"id": "2c1566c6a8382fce51c06d2a", "equipmentIndex": 0, "work_date": "2013-01-10", "shift": "noche", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se resetea Time Out por mala maniobra"},
    {"id": "d439bbd9426250d8b9677036", "equipmentIndex": 1, "work_date": "2013-01-10", "shift": "manana", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se monitoriza la secuencia de carga de microaleados,pues por la noche parece haber tenido algún problema de sobrecarga en la TP5. En las cargas hechas, sí para el F43, aunque echaba algunos kilos  de más.(80) Se han variado los parámetros. El de velocidad rápida a lenta se deja en 60 Kgs. y el peso de cola en 40 Kgs.Las dos restantes cargas han funcionado correctamente."},
    {"id": "070f5fc2fd1ac010e01f2866", "equipmentIndex": 2, "work_date": "2013-01-10", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se modifica el programa para que la señalizacion este intermitente , cuando se realiza la maniobra de sacar bulones y garras . Se añaden 40 segundos en el estado S5 de la secuencia de amarre"},
    {"id": "1e0d6f27264b1425f9e09411", "equipmentIndex": 3, "work_date": "2013-01-10", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Cuando sale el carro , se va a emergencia , por quedarse activado el limitador de posicion horno , se actua en el limitador y despues se posiciona bien . En un rato sin cuchara se revisa el limitador y se limpia de escoria , se hacen pruebas y vuelve bien , pero si se fuerza un poco a mano no vuelve . Convendria cuando dejen triempo , cambiar el limitador"},
    {"id": "fef861675bba70df9abcd54f", "equipmentIndex": 4, "work_date": "2013-01-11", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se mete la  alimentación al arrancador del ventilador nº1 por petición de producción"},
    {"id": "89365ff19e88525e90f2b510", "equipmentIndex": 5, "work_date": "2013-01-11", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Las zonas del preventivo hay que cambiarlas 3 años seguidos con Aditivos es demasiado. Tambien nos gustan los hornos de afino."},
    {"id": "3a7fa8a170b4accf3639e22d", "equipmentIndex": 6, "work_date": "2013-01-11", "shift": "manana", "responsible_group": "3", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "TRABAJOS DE PIQUERA:\r\n.- Se cambia línea y la caña del Catfis\r\n.- Se sueldan dos tacos y se colocan dos trenzas que estaban sueltas.\r\n.-Revisados limitadores mástil y bóveda.\r\n.-Queda ECU en Independientes."},
    {"id": "fb3c8d39da12e4f1cbd46412", "equipmentIndex": 7, "work_date": "2013-01-11", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se forra con karlane la manguera y se limpian de escoria los limitadores lado horno"},
    {"id": "ac4786d126efe5dcc41d4568", "equipmentIndex": 8, "work_date": "2013-01-11", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se sube de la toma 8 con 30,5Kv a la toma 10 con 31,1Kv , por peticion del compacto"},
    {"id": "ab616f14a1e2ca161f8168cc", "equipmentIndex": 9, "work_date": "2013-01-12", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se dispara la grua CD02 por sobretensión, se bajan dos tomas el trafo se Servicios dejandolo en la toma 8. Sigue sin dejar rearmar, se sube a la grua  y vemos que el relé de vigilancia de tensión sigue marcando máxima, se sube la tensión de máximaa 440 voltios y desaparece la alarma, se vuelve a dejar como estaba en 430 voltios."},
    {"id": "10e26b27c15976ccb835cb40", "equipmentIndex": 10, "work_date": "2013-01-12", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Sale alarma de temperatura del carbonyet nº2 en ocasiones cortando la fusión. La medida es falsa por lo que se desconecta la PT100 en el transmisor Q1A42 (se desemborna el hilo 223 de la borna 2) posteriormente se normaliza. Al desconectar la PT la medida cae a cero y permite fundir."},
    {"id": "a325e774a67f0b651bb18f54", "equipmentIndex": 11, "work_date": "2013-01-12", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se quitan rectificadores independientes.\r\nSe baja la toma del trafo de la 10 a la 5.\r\nSe meten condensadores."},
    {"id": "058990b6a8c28375e469b1f0", "equipmentIndex": 12, "work_date": "2013-01-12", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Vuelve a tener oscilaciones la indicación de temperatura del panel dela caja llegando a >100º y cortando la fusión. Se modifica en programa BP27 lin 327, metiendo entre /* la alarma por >45º con la que da Break PLC. Pendiente de mirar las conexiones y PT en alguna parada."},
    {"id": "d5048af096cb67b9f66b996f", "equipmentIndex": 13, "work_date": "2013-01-12", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No salía el carro. Se habia desprendido un lobo de la boveda. han subido los electrodos y luego se ha vuelto a probara tras darle al bypass de limitadores y ha salido bien. Se retiran las mangueras, para dejar margen a quitar con un gancho de la grua, el lobo que habia quedado en la cornisa de la cuchara. Cae sin causar daños."},
    {"id": "1d3e03880ef8044957f91e3c", "equipmentIndex": 5, "work_date": "2013-01-12", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "De afino2 avisan de que no les llegaban las muestras al laboratorio.Tiempo excedido. Electricamente no se aprecia nada mal. Se hacen varias pruebas,no volviendo a dar problemas durante el turno."},
    {"id": "1ef0270e1cc8c174a0d62c8e", "equipmentIndex": 14, "work_date": "2013-01-12", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Sobre las 21 H. caen comunicaciones en Arco 1 y Cuchara2. El problema lo manda la procesadora PLC Aditivos que se encuentra en fallo(led rojo de error). Reseteamos el PLC y se vuelve a normalizar."},
    {"id": "2bda410900c69cceda84949d", "equipmentIndex": 14, "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se fuerza el bit de receta preparada en TR1.1 y se normalizan parametros en las pantallas"},
    {"id": "807a7a6a49f14f0dedb8fec2", "equipmentIndex": 15, "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "En la paradsa por cambio de bovedilla , se revisa la Pt100 correspondiente a la caja , que es la que ha fallado , y aunque no se ven flojos , se reaprietan los cables de la pt"},
    {"id": "de578cd9490e3809a065d8aa", "equipmentIndex": 16, "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Avisan de que no les rearma la grua . Vemos que tenemos 32,4Kv en el trafo . Se baja a la toma 6 con 31,5Kv , pero sigue sin rearmar . Se sube a la grua y se ajusta el rele a 435v , quitandose el fallo"},
    {"id": "237cbd2a24864c3fb83ad208", "equipmentIndex": 17, "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "No se posicionaba el carro D4.1 . Se realiza una maniobra en local y despues se posiciona bien"},
    {"id": "8a699e718d206ed83bc90500", "equipmentIndex": 18, "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma disparo del trafo por sobreintensidad"},
    {"id": "8a398878de4de267b7ca3b56", "equipmentIndex": 19, "work_date": "2013-01-13", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se olvido de apuntar ayer. Se cambia la caña, linea y conector. La primera estaba rota en la parte de la unión roscada."},
    {"id": "27283288c6c6e7c14e533365", "equipmentIndex": 12, "work_date": "2013-01-13", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Tras lo realizado por el relevo anterior en la PT y no ver en el historico oscilaciones desde hace unas 24h, se habilita el break quitando /* donde ayer se metió. El caso es que al de unos minutos corta por subir la temepeartura a >150º. ?? se vuelve adejar deshabilitado en el break."},
    {"id": "41c961d77abb08e4991c85b4", "equipmentIndex": 20, "work_date": "2013-01-13", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Por no llegar mecanicamente  el codo móvil a su posición de cierre y puedan seguir fundiendo, se adelanta el limitador para que señalice cerrado."},
    {"id": "ef38008b11b6d7884c13ff95", "equipmentIndex": 21, "work_date": "2013-01-13", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Por disparos en grúas CDs se sube la toma del trafo de servicios de la T5 a T9 (31,4Kv)"},
    {"id": "aaf2a534844c9b260ba8751a", "equipmentIndex": 22, "work_date": "2013-01-14", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Avisan de que esta disparado el interruptor , vemos que marca fallo por baja tension en el DCC . Se quita el fallo y se rearma el interruptor . Despues nos enteramos que se ha producido una oscilacion y en laminacion se han disparado las cajas"},
    {"id": "bad007b02a9e8fd2f4c68a29", "equipmentIndex": 23, "work_date": "2013-01-14", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se encuentra disparado el motor , por vibraciones en el lado ventilador . Se rearma y arranca bien , queda marcando 1mms"},
    {"id": "6c405ac75073f37873179309", "equipmentIndex": 24, "work_date": "2013-01-14", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se suelta la valvula para que la cambien los mecanicos , despues se vuelve a conectar"},
    {"id": "bb3c563a1d07a2a928b7ce4c", "equipmentIndex": 25, "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No marcaba ni retirado ni posicionado los estabilizadores lado colada,encontramos la tarjeta sin ninguna entrada se mide llegando 12v de alimentacion ala tarjeta.Se desconecta el magnetico F107 y al volver a conectarlo tenemos los 24v.Pendiente cambiar el magnetico cuando se pueda."},
    {"id": "cad74a5bee320fd2201a1705", "equipmentIndex": 26, "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Habia fallo de encendido del rectificador Nº2,se comprueba que esta en fallo la fuente Nº1.Se cambia por una nueva y se deja en servicio."},
    {"id": "fbf2706b6c362aa4a42f72ce", "equipmentIndex": 5, "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se repara el foco de alumbrado de la pasarela telescopica del horno electrico Nº1."},
    {"id": "34763c4dd986b809a22122a8", "equipmentIndex": 27, "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a fundir."},
    {"id": "b8d33ae264e74d6e0b91a58c", "equipmentIndex": 28, "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No paraba la secuencia del trasporte,comprobamos que no ve el detector de corte en el horno.Se encuentra cable suelto del detector,sigue el persomal de dia con el trabajo."},
    {"id": "bb2981f5a808332dad0cd2a8", "equipmentIndex": 29, "work_date": "2013-01-14", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se saca tensión a la grúa por trabajos mecanicos, cuando terminana por hoy se vuelve a dejar disponible para emergencias. Mañana seguiran y volveran a pedir sacar tensión."},
    {"id": "34dcee4b303cf00ac1263866", "equipmentIndex": 30, "work_date": "2013-01-14", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se mete el cubiculo y se pone en marcha el segundo ventilador."},
    {"id": "f1ed820fe97cabbf1201cd1f", "equipmentIndex": 31, "work_date": "2013-01-14", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Cuando van a calentar, no les cierra el disyuntor. Se ve que esta realmente abierto y que no hay timeout. Se realizan pruebas en local pero no cierra. Cambian la cuchara al HC1, se saca 30kv de la subestación y se comienza a mirar la maniobra. Se localiza abierto un contacto NC del rele antibombeo kn. Puenteandolo entre 69 de bornas del propio disyuntor  y la borna 2 de las levas de Q1, nos deja meter desde el mando local forzando las condiciones necesarias (rearme). Se decide realizar un puente fijo con fastón, se cierran tapas, se mete 30kv en entrada y se realiza una prueba de marcha en remoto y en vacio, funcionando bien. Queda disponible para si se necesita por algun problema en HC1. Mañana lo mirara el equipo de día."},
    {"id": "afa310e4a5bc7bc6cadc3c73", "equipmentIndex": 32, "work_date": "2013-01-15", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "En el secador de chatarra,posición cesta 1 daba problemas la válvula del conducto de aspiración al sobrepasar el tiempo de apertura. Le cuesta abrir. Subimos el tiempo en programa y parece que queda solucionado.Se ha estado usando toda la noche."},
    {"id": "f2190d436c31828cc5e3b143", "equipmentIndex": 33, "work_date": "2013-01-15", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "El lazo Nº3 de la fibra optica esta en fallo,importante normalizar pues coge el trafo de servicios y no deja actuar sobre las tomas del trafo."},
    {"id": "d82f20feca5225b320aa2f48", "equipmentIndex": 31, "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a fundir."},
    {"id": "2dd9c8dd030f505c310dd5d3", "equipmentIndex": 34, "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se realizan trabajos de piquera\r\nSe ponen rectificadores independientes y se sacan los filtros\r\nSe cambia la caña y la linea del Catfis.\r\nSe revisan las tierras de la boveda (bien)."},
    {"id": "735f08ea947427ebd765cf00", "equipmentIndex": 35, "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se quita la alimentacion general en la viga de la grua para trabajos mecanicos."},
    {"id": "f3b5ee45a540441a22bf8078", "equipmentIndex": 36, "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se producen sobretensiones en los cuatro rectificadores al principio de la colada y cuando se normaliza fallo de hilo en el electrodo Nº2.Se desconecta el electrodo y con 20MW se normaliza."},
    {"id": "ae8d47aa9c5cc0f77a0687b0", "equipmentIndex": 37, "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se ha sacado un magnetico de 2A para la tarjeta F107,se deja en el CCM de HE1.Pendiente colocar con tiempo pues puede haber problemas para colocarlo."},
    {"id": "7e3e3cbea7d82eb11ae6846a", "equipmentIndex": 38, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se modifica el paro por nivel alto del 65 al 95 para permitir subir material de la tolva y vaciarla. Se deja normalizado."},
    {"id": "581be3c0608a376025cf3c5f", "equipmentIndex": 39, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se modifican los valores de nivel alto para permitir meter el material que habia quedado en la tolva de camiones. Queda normalizado."},
    {"id": "4ad87a2313ee2bccecf17294", "equipmentIndex": 40, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No funcionaban las comunicaciones entre el PLC y More. La tarjeta bitbus no marcaba fallo pero monitorizando los modulos salia error. Se aprovecha cuando gunitan para resetear el PLC y se normaliza."},
    {"id": "f97932e691378807f8d0a7c0", "equipmentIndex": 29, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Tras entregar la grúa los mecanicos, se mete tensión y se prueba. Se entrega a produccion."},
    {"id": "44b8b67074f39c284d02fcba", "equipmentIndex": 41, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Sobre las 20:00h con 36000kw avisan de que estan en cero el 1 y 2, se rearma y sale fallo cable en el 2, rearman pero sigue en cero. Se deshabilita y se conecta con 45000kw entrando bien. Sigue en independientes. La modificación de suma y puesta de consignas a cero por fallo cable parece haber funcionado bien."},
    {"id": "eb23033ac36b7561bb7a1e74", "equipmentIndex": 42, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No arrancaba y estaba el variador con consigna del 25%. No se llega a encontrar otra forma de arrancar que resetear el variador y luego arranca al 100% y bien."},
    {"id": "fa1cbb7bc7ac3e8f260dbf96", "equipmentIndex": 43, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se saca el conector de la bobina de la TR1.1 por necesidades de producción. Más tarde se mete."},
    {"id": "22eeba402c0f7ec52934c83c", "equipmentIndex": 44, "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "El operator redundante sigue sin ver los valores de aditivos. Se cree que hay que resetear el PLC de aditivos para ver si engancha. Para cuando se tenga el suficiente tiempo parado el horno y que de margen."},
    {"id": "2465d28376e322fc3fcc485a", "equipmentIndex": 45, "work_date": "2013-01-16", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se encuentran parados Filtros 4 y 10. Rearme térmico."},
    {"id": "a10056d187a3c61b066760af", "equipmentIndex": 46, "work_date": "2013-01-16", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "HE1 : Se deja normalizado ECu y se meten filtros de  Iberdrola.\r\nTrafo de servicios en toma 8"},
    {"id": "5f248095875021252a55825c", "equipmentIndex": 5, "work_date": "2013-01-16", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se revisan puntos del preventivo semanal."},
    {"id": "0ee22589eadfe7a542fe6904", "equipmentIndex": 29, "work_date": "2013-01-16", "shift": "manana", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se saca la alimentacion general de la grua para realizar trabajos de mantenimiento mecánico. Posteriormente se vuelve a normalizar."},
    {"id": "c3952d4943ee5bf5eabf5b02", "equipmentIndex": 44, "work_date": "2013-01-16", "shift": "manana", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se rearma el alumbrado de la cota cero (estaciones de regulacion de gas y oxígeno)."},
    {"id": "bd8078289e0151756d4d8afa", "equipmentIndex": 47, "work_date": "2013-01-16", "shift": "manana", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se rearma la celda de maniobra de 30KV."},
    {"id": "fbd7fb695fece51d31b636cf", "equipmentIndex": 48, "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a calentar cuchara."},
    {"id": "e74e333d78970eaabcd4bc56", "equipmentIndex": 49, "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "No funcionaba ninguna maniobra,se encuentra flojo el comun de la seta a las maniobras.Se aprieta y se normaliza."},
    {"id": "1318104a4f8ba004fe2d9552", "equipmentIndex": 50, "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Nos comenta el operador que no les marca el peso la linea Nº1,comprobamos que el inductivo del contador esta marcando fijo y no cambia.Se saca uno del almacen y se coloca,se deja la linea marcando el peso."},
    {"id": "fbedeb4a158d507cadc57a81", "equipmentIndex": 34, "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se encuentra un tramo de la bandeja que lleva los cables de las PT de la cuba panelable suelta,se coloca manta de aislamiento y los mecanicos sueldan el tramo con chapa.Se deja operativo."},
    {"id": "0ef6a6a6a118448628932ddb", "equipmentIndex": 51, "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a fundir."}
];

db.equipment.createIndex({ center: 1, installation: 1, machine: 1, component: 1 }, { unique: true });
// Los partes originales carecen de autor. Esta cuenta de archivo identifica la importación histórica.
const created_at = new Date();
const archiveUser = db.users.findOneAndUpdate(
    { username: "archivo-2013", email: "archivo-2013@example.invalid" },
    { $setOnInsert: { role: "user", password_hash: "$2b$10$H21fuuwkCPllQ8T2SpbTDO0cFtQYWfSLLENWTo3osOBqmsK6ICmhe", created_at } },
    { upsert: true, returnDocument: "after" },
);


// Hash bcrypt de la contraseña "administrador"; nunca se guarda en texto plano.
// $setOnInsert evita modificar una cuenta admin que ya exista.
db.users.updateOne(
    { username: "admin", email: "admin@reibax.com" },
    { $setOnInsert: {
        role: "admin",
        password_hash: "$2b$10$NbjbvL8X7akP8wcNzWUsk.SuU95wxPgwAJwlPXaeKqVtsghk3HlXq",
        created_at,
    } },
    { upsert: true },
);

const equipmentIds = locations.map(location => {
    const equipment = db.equipment.findOneAndUpdate(
        location,
        { $setOnInsert: { created_at } },
        { upsert: true, returnDocument: "after" },
    );
    return equipment._id;
});

for (const { id, equipmentIndex, ...report } of reports) {
    db.work_reports.updateOne(
        { _id: ObjectId(id) },
        { $setOnInsert: {
            ...report,
            work_date: new Date(report.work_date + "T00:00:00.000Z"),
            equipment_id: equipmentIds[equipmentIndex],
            equipment_location: {
                center: locations[equipmentIndex].center,
                installation: locations[equipmentIndex].installation,
                machine: locations[equipmentIndex].machine,
                component: locations[equipmentIndex].component ?? "",
            },
            created_by_user_id: archiveUser._id,
            created_at,
        } },
        { upsert: true },
    );
}
