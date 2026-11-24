// -- =====================================================================
// -- Sample electrical work reports imported from the 20XX workbook.
// -- Excel descriptions and equipment values stay Spanish; RE is the responsible group.
// -- Excel TURNO: 01/06/20XX -> manana, 14 - 22 -> tarde, 22/06/20XX -> noche.
// -- Excel PARADA: any non-zero source value is normalized to TRUE.
// -- Historical rows have no application account, so created_by_user_id is NULL.
// -- This seed is rerunnable and does not truncate existing data.
// -- =====================================================================
const locations = [
     {"center": "NOTAS VARIAS", "installation": "NOTAS VARIAS", "machine": "NOTAS VARIAS", "component": ""},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "POLIPASTO", "component": "MOTOR 1 TRANSLACIÓN"},
    {"center": "HORNO ARCO 1", "installation": "RECTIFICADORES", "machine": "RECTIFICADOR 1", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "C. ELECTRICO DE POTENCIA DE C.C", "machine": "CABLES REFRIGERADOS E. FONDO", "component": ""},
    {"center": "HORNO CUCHARA 2", "installation": "CIRCUITO DE ALTA 30KV", "machine": "TRANSFORMADOR DE 30 KV", "component": ""},
    {"center": "SUB. ELECTRICA", "installation": "AUXILIARES", "machine": "ALIMENTACIONES B.T", "component": ""},
    {"center": "DEPURACION HUMOS", "installation": "CCM _9", "machine": "CCM DEPURACION NUEVA", "component": ""},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "POLIPASTO", "component": "CABLES ECOS.DE CORTINA"},
    {"center": "HORNO CUCHARA", "installation": "CALENTADOR HE1", "machine": "PILOTO", "component": "ESTABILIZADOR DE PRESION"},
    {"center": "HORNO CUCHARA", "installation": "SECADOR 3", "machine": "EQUIPO ELECTRICO", "component": "SONDA DE TEMPERATURA"},
    {"center": "SUB. ELECTRICA", "installation": "TRANSFORMADORES", "machine": "TRANSFORMADOR SERVICIOS", "component": "CAMBIADOR DE TOMAS"},
    {"center": "HORNO ARCO 1", "installation": "CUBA PANELABLE", "machine": "PANEL 1", "component": "PT100"},
    {"center": "HORNO CUCHARA 2", "installation": "EQUIPO HIDRAULICO", "machine": "BOMBA 1", "component": ""},
    {"center": "PLANTA DE AGUAS", "installation": "RED DE AIRE COMPRIMIDO", "machine": "COMPRESOR ZR-04 Nº 6", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "BOVEDA", "machine": "TEMPERATURAS  PANELES", "component": "PT 8"},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 4", "component": "PT 100 RETORNO AGUA"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 8", "machine": "T. NEUMATICO (23)", "component": "MOTOR T. NEUMÁTICO 1"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 8", "machine": "VENTILADOR 1 (25)", "component": "MOTOR VENTILADOR"},
    {"center": "HORNO ARCO 1", "installation": "CCM", "machine": "PLC SIMATIC S7-400", "component": "CPU"},
    {"center": "HORNO CUCHARA 2", "installation": "CIRCUITO DE ALTA 30KV", "machine": "HORNO CUCHARA 2", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "CUBA DE FONDO H-1", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "MASTIL", "machine": "MASTIL", "component": ""},
    {"center": "HORNO ARCO 2", "installation": "CIRCUITO DE ALTA 30 KV", "machine": "HORNO DE ARCO Nº 2", "component": ""},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 4", "machine": "SISTEMA DE LIMPIEZA (02)", "component": "VENTILADOR LIMPIEZA"},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "POLIPASTO", "component": ""},
    {"center": "PLANTA DE AGUAS", "installation": "RED DE AIRE COMPRIMIDO", "machine": "COMPRESOR ZR-04 Nº 6", "component": "CELDA ALIMENTACION"},
    {"center": "PLANTA DE AGUAS", "installation": "DECANTADORES", "machine": "INSTALACION", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 1", "component": "AISLAMIENTOS"},
    {"center": "HORNO ARCO 1", "installation": "CARRO COLADA", "machine": "PESAJE", "component": "EQUIPO PESAJE"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 8", "machine": "VENTILADOR 3 (27)", "component": "NIVEL ACEITE BAJO VENTILAD"},
    {"center": "HORNO CUCHARA 2", "installation": "CIRCUITO DE ALTA 30KV", "machine": "CELDA DE ENTRADA", "component": ""},
    {"center": "COMUNES ACERIA", "installation": "CIRCUITO CARGA DE SILO A MUELLE", "machine": "Z5", "component": ""},
    {"center": "HORNO ARCO 2", "installation": "CIRCUITO DE ALTA 30 KV", "machine": "CELDA DE ENTRADA", "component": ""},
    {"center": "HORNO CUCHARA", "installation": "VOLTEADOR LADO SESTAO", "machine": "EQUIPO ELECTRICO", "component": "PLC"},
    {"center": "HORNO ARCO 1", "installation": "INYECCION CARBON", "machine": "INYECCIÓN 1", "component": "VÁLVULA  CARGA CARBÓN"},
    {"center": "HORNO ARCO 1", "installation": "CCM", "machine": "ECU", "component": "ORDENADOR PC"},
    {"center": "SUB. ELECTRICA", "installation": "AUXILIARES", "machine": "ALIMENTACIONES B.T", "component": "RELES DE INTERRUMPIBILIDAD"},
    {"center": "HORNO CUCHARA 2", "installation": "MAQUINAS", "machine": "LANZA TOMA TEMPERATURA", "component": "LANZA AUTOMATICA"},
    {"center": "HORNO ARCO 2", "installation": "RECTIFICADORES", "machine": "ARMARIO DE IMPULSOS RECTIFICADOR 1", "component": ""},
    {"center": "HORNO CUCHARA 1", "installation": "CIRCUITO DE ALTA 30KV", "machine": "CELDA DE MANIOBRA", "component": ""},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 2", "machine": "CONDUCTO T / 3 (11)", "component": ""},
    {"center": "HORNO CUCHARA 1", "installation": "EQUIPO HIDRAULICO", "machine": "DEPÓSITO", "component": "BOMBA RECIRCULACIÓN 19"},
    {"center": "HORNO ARCO 1", "installation": "RECTIFICADORES", "machine": "RECTIFICADOR 2", "component": "TIRISTOR 4 RAMA 1"},
    {"center": "HORNO ARCO 1", "installation": "RECTIFICADORES", "machine": "RECTIFICADOR 2", "component": "TIRISTOR 1  RAMA 1"},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 1", "component": "TERMOPARES ELECTRODO"},
    {"center": "COMUNES ACERIA", "installation": "CIRCUITO DE CARGA A SILOS", "machine": "TOLVA TC1+ F1", "component": "PML"},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "ELEVACIÓN PRINCIPAL AB-01", "component": "MOTOR 2M1"},
    {"center": "HORNO ARCO 1", "installation": "RECTIFICADORES", "machine": "RECTIFICADOR 2", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "CUBA PANELABLE", "machine": "PUERTA DE ESCORIA", "component": "CADENAS"},
    {"center": "HORNO ARCO 1", "installation": "BOVEDA", "machine": "TEMPERATURAS  PANELES", "component": "PT 5"}
    ,{"center": "HORNO ARCO 1", "installation": "BOVEDA", "machine": "TEMPERATURAS  PANELES", "component": "PT 5"},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "TRASLACCIÓN DEL PUENTE", "component": "MOTOR 2"},
    {"center": "COMUNES ACERIA", "installation": "CIRCUITO CARGA A HC1 Y C1", "machine": "TR-1", "component": "ELECTROVALVULAS"},
    {"center": "HORNO ARCO 1", "installation": "CARRO COLADA", "machine": "ACCIONAMIENTO CARRO COLADA", "component": ""},
    {"center": "PLANTA DE AGUAS", "installation": "RED DE AIRE COMPRIMIDO", "machine": "COMPRESOR ZR-04 Nº 1", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "INYECCION CARBON", "machine": "INYECCIÓN 2", "component": "VÁLVULA DE DECOMPRESIÓN D2Y3"},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "TRASLACCIÓN DEL PUENTE", "component": ""},
    {"center": "HORNO CUCHARA 2", "installation": "MAQUINAS", "machine": "LANZA TOMA TEMPERATURA", "component": ""},
    {"center": "HORNO ARCO 1", "installation": "VARIOS HORNO ELECTRICO Nº1", "machine": "REPARACION", "component": "MANIOBRAS- PRUEBAS"},
    {"center": "PLANTA DE AGUAS", "installation": "RED DE AIRE COMPRIMIDO", "machine": "COMPRESOR ZR-04 Nº 3", "component": ""},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "SISTEMAS AUXILIARES", "component": "RADIOMANDO EMISOR CONTROLA"},
    {"center": "HORNO ARCO 1", "installation": "CUBA DE FONDO", "machine": "ELECTRODO DE FONDO 1", "component": ""},
    {"center": "HORNO CUCHARA 1", "installation": "CARRO 1", "machine": "POSICIONAMIENTO", "component": "LIMTADOR COLADA"},
    {"center": "HORNO ELECTRICO", "installation": "AB-01", "machine": "TRASLACCIÓN DEL PUENTE", "component": "ESTATOVAR"},
    {"center": "HORNO ARCO 1", "installation": "INYECCION DE GASES", "machine": "RAMPA DE O2", "component": ""},
    {"center": "HORNO CUCHARA", "installation": "POLIPASTO 3  REP. CUCHARAS", "machine": "EQUIPO ELECTRICO", "component": ""},
    {"center": "COMUNES ACERIA", "installation": "CIRCUITO CARGA A HC1 Y C1", "machine": "TP-2", "component": "CELULAS+ EQUIPO"},
    {"center": "HORNO ARCO 1", "installation": "INYECCION CARBON", "machine": "INYECCIÓN 1", "component": "LIMITADOR V. CARGA"},
    {"center": "DEPURACION HUMOS", "installation": "ZONA 2", "machine": "CÁMARA COMBUSTIÓN (08)", "component": "POLIPASTO PUERTA"},
    {"center": "HORNO CUCHARA 1", "installation": "MAQUINAS", "machine": "LANZA TOMA TEMPERATURA", "component": ""}
]

const reports = [
    
    {"equipmentIndex": 80, "original_ot": "1098012", "work_date": "2013-01-10", "shift": "noche", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se resetea Time Out por mala maniobra"},
    {"equipmentIndex": 81, "original_ot": "1099258", "work_date": "2013-01-10", "shift": "manana", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se monitoriza la secuencia de carga de microaleados,pues por la noche parece haber tenido algún problema de sobrecarga en la TP5. En las cargas hechas, sí para el F43, aunque echaba algunos kilos  de más.(80) Se han variado los parámetros. El de velocidad rápida a lenta se deja en 60 Kgs. y el peso de cola en 40 Kgs.Las dos restantes cargas han funcionado correctamente."},
    {"equipmentIndex": 33, "original_ot": "1100688", "work_date": "2013-01-10", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se modifica el programa para que la señalizacion este intermitente , cuando se realiza la maniobra de sacar bulones y garras . Se añaden 40 segundos en el estado S5 de la secuencia de amarre"},
    {"equipmentIndex": 84, "original_ot": "1100689", "work_date": "2013-01-10", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Cuando sale el carro , se va a emergencia , por quedarse activado el limitador de posicion horno , se actua en el limitador y despues se posiciona bien . En un rato sin cuchara se revisa el limitador y se limpia de escoria , se hacen pruebas y vuelve bien , pero si se fuerza un poco a mano no vuelve . Convendria cuando dejen triempo , cambiar el limitador"},
    {"equipmentIndex": 85, "original_ot": "1100717", "work_date": "2013-01-11", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se mete la  alimentación al arrancador del ventilador nº1 por petición de producción"},
    {"equipmentIndex": 0, "original_ot": "1100719", "work_date": "2013-01-11", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Las zonas del preventivo hay que cambiarlas 3 años seguidos con Aditivos es demasiado. Tambien nos gustan los hornos de afino."},
    {"equipmentIndex": 87, "original_ot": "1100740", "work_date": "2013-01-11", "shift": "manana", "responsible_group": "3", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "TRABAJOS DE PIQUERA:\r\n.- Se cambia línea y la caña del Catfis\r\n.- Se sueldan dos tacos y se colocan dos trenzas que estaban sueltas.\r\n.-Revisados limitadores mástil y bóveda.\r\n.-Queda ECU en Independientes."},
    {"equipmentIndex": 88, "original_ot": "1100772", "work_date": "2013-01-11", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se forra con karlane la manguera y se limpian de escoria los limitadores lado horno"},
    {"equipmentIndex": 10, "original_ot": "1100773", "work_date": "2013-01-11", "shift": "tarde", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se sube de la toma 8 con 30,5Kv a la toma 10 con 31,1Kv , por peticion del compacto"},
    {"equipmentIndex": 89, "original_ot": "1100796", "work_date": "2013-01-12", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se dispara la grua CD02 por sobretensión, se bajan dos tomas el trafo se Servicios dejandolo en la toma 8. Sigue sin dejar rearmar, se sube a la grua  y vemos que el relé de vigilancia de tensión sigue marcando máxima, se sube la tensión de máximaa 440 voltios y desaparece la alarma, se vuelve a dejar como estaba en 430 voltios."},
    {"equipmentIndex": 90, "original_ot": "1100797", "work_date": "2013-01-12", "shift": "noche", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Sale alarma de temperatura del carbonyet nº2 en ocasiones cortando la fusión. La medida es falsa por lo que se desconecta la PT100 en el transmisor Q1A42 (se desemborna el hilo 223 de la borna 2) posteriormente se normaliza. Al desconectar la PT la medida cae a cero y permite fundir."},
    {"equipmentIndex": 91, "original_ot": "1100813", "work_date": "2013-01-12", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se quitan rectificadores independientes.\r\nSe baja la toma del trafo de la 10 a la 5.\r\nSe meten condensadores."},
    {"equipmentIndex": 92, "original_ot": "1100814", "work_date": "2013-01-12", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Vuelve a tener oscilaciones la indicación de temperatura del panel dela caja llegando a >100º y cortando la fusión. Se modifica en programa BP27 lin 327, metiendo entre /* la alarma por >45º con la que da Break PLC. Pendiente de mirar las conexiones y PT en alguna parada."},
    {"equipmentIndex": 93, "original_ot": "1100815", "work_date": "2013-01-12", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No salía el carro. Se habia desprendido un lobo de la boveda. han subido los electrodos y luego se ha vuelto a probara tras darle al bypass de limitadores y ha salido bien. Se retiran las mangueras, para dejar margen a quitar con un gancho de la grua, el lobo que habia quedado en la cornisa de la cuchara. Cae sin causar daños."},
    {"equipmentIndex": 0, "original_ot": "1100823", "work_date": "2013-01-12", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "De afino2 avisan de que no les llegaban las muestras al laboratorio.Tiempo excedido. Electricamente no se aprecia nada mal. Se hacen varias pruebas,no volviendo a dar problemas durante el turno."},
    {"equipmentIndex": 94, "original_ot": "1100836", "work_date": "2013-01-12", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Sobre las 21 H. caen comunicaciones en Arco 1 y Cuchara2. El problema lo manda la procesadora PLC Aditivos que se encuentra en fallo(led rojo de error). Reseteamos el PLC y se vuelve a normalizar."},
    {"equipmentIndex": 94, "original_ot": "1100837", "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se fuerza el bit de receta preparada en TR1.1 y se normalizan parametros en las pantallas"},
    {"equipmentIndex": 95, "original_ot": "1100839", "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "En la paradsa por cambio de bovedilla , se revisa la Pt100 correspondiente a la caja , que es la que ha fallado , y aunque no se ven flojos , se reaprietan los cables de la pt"},
    {"equipmentIndex": 96, "original_ot": "1100840", "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Avisan de que no les rearma la grua . Vemos que tenemos 32,4Kv en el trafo . Se baja a la toma 6 con 31,5Kv , pero sigue sin rearmar . Se sube a la grua y se ajusta el rele a 435v , quitandose el fallo"},
    {"equipmentIndex": 76, "original_ot": "1100841", "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "No se posicionaba el carro D4.1 . Se realiza una maniobra en local y despues se posiciona bien"},
    {"equipmentIndex": 97, "original_ot": "1100842", "work_date": "2013-01-13", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma disparo del trafo por sobreintensidad"},
    {"equipmentIndex": 98, "original_ot": "1100855", "work_date": "2013-01-13", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se olvido de apuntar ayer. Se cambia la caña, linea y conector. La primera estaba rota en la parte de la unión roscada."},
    {"equipmentIndex": 92, "original_ot": "1100869", "work_date": "2013-01-13", "shift": "manana", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Tras lo realizado por el relevo anterior en la PT y no ver en el historico oscilaciones desde hace unas 24h, se habilita el break quitando /* donde ayer se metió. El caso es que al de unos minutos corta por subir la temepeartura a >150º. ?? se vuelve adejar deshabilitado en el break."},
    {"equipmentIndex": 99, "original_ot": "1100882", "work_date": "2013-01-13", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Por no llegar mecanicamente  el codo móvil a su posición de cierre y puedan seguir fundiendo, se adelanta el limitador para que señalice cerrado."},
    {"equipmentIndex": 100, "original_ot": "1100884", "work_date": "2013-01-13", "shift": "tarde", "responsible_group": "3", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Por disparos en grúas CDs se sube la toma del trafo de servicios de la T5 a T9 (31,4Kv)"},
    {"equipmentIndex": 79, "original_ot": "1100887", "work_date": "2013-01-14", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Avisan de que esta disparado el interruptor , vemos que marca fallo por baja tension en el DCC . Se quita el fallo y se rearma el interruptor . Despues nos enteramos que se ha producido una oscilacion y en laminacion se han disparado las cajas"},
    {"equipmentIndex": 101, "original_ot": "1100888", "work_date": "2013-01-14", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se encuentra disparado el motor , por vibraciones en el lado ventilador . Se rearma y arranca bien , queda marcando 1mms"},
    {"equipmentIndex": 102, "original_ot": "1100889", "work_date": "2013-01-14", "shift": "noche", "responsible_group": "2", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se suelta la valvula para que la cambien los mecanicos , despues se vuelve a conectar"},
    {"equipmentIndex": 104, "original_ot": "1100930", "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No marcaba ni retirado ni posicionado los estabilizadores lado colada,encontramos la tarjeta sin ninguna entrada se mide llegando 12v de alimentacion ala tarjeta.Se desconecta el magnetico F107 y al volver a conectarlo tenemos los 24v.Pendiente cambiar el magnetico cuando se pueda."},
    {"equipmentIndex": 47, "original_ot": "1100931", "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Habia fallo de encendido del rectificador Nº2,se comprueba que esta en fallo la fuente Nº1.Se cambia por una nueva y se deja en servicio."},
    {"equipmentIndex": 0, "original_ot": "1100932", "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se repara el foco de alumbrado de la pasarela telescopica del horno electrico Nº1."},
    {"equipmentIndex": 105, "original_ot": "1100933", "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a fundir."},
    {"equipmentIndex": 103, "original_ot": "1100934", "work_date": "2013-01-14", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No paraba la secuencia del trasporte,comprobamos que no ve el detector de corte en el horno.Se encuentra cable suelto del detector,sigue el persomal de dia con el trabajo."},
    {"equipmentIndex": 109, "original_ot": "1100986", "work_date": "2013-01-14", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se saca tensión a la grúa por trabajos mecanicos, cuando terminana por hoy se vuelve a dejar disponible para emergencias. Mañana seguiran y volveran a pedir sacar tensión."},
    {"equipmentIndex": 110, "original_ot": "1100987", "work_date": "2013-01-14", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se mete el cubiculo y se pone en marcha el segundo ventilador."},
    {"equipmentIndex": 111, "original_ot": "1100989", "work_date": "2013-01-14", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Cuando van a calentar, no les cierra el disyuntor. Se ve que esta realmente abierto y que no hay timeout. Se realizan pruebas en local pero no cierra. Cambian la cuchara al HC1, se saca 30kv de la subestación y se comienza a mirar la maniobra. Se localiza abierto un contacto NC del rele antibombeo kn. Puenteandolo entre 69 de bornas del propio disyuntor  y la borna 2 de las levas de Q1, nos deja meter desde el mando local forzando las condiciones necesarias (rearme). Se decide realizar un puente fijo con fastón, se cierran tapas, se mete 30kv en entrada y se realiza una prueba de marcha en remoto y en vacio, funcionando bien. Queda disponible para si se necesita por algun problema en HC1. Mañana lo mirara el equipo de día."},
    {"equipmentIndex": 112, "original_ot": "1101010", "work_date": "2013-01-15", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "En el secador de chatarra,posición cesta 1 daba problemas la válvula del conducto de aspiración al sobrepasar el tiempo de apertura. Le cuesta abrir. Subimos el tiempo en programa y parece que queda solucionado.Se ha estado usando toda la noche."},
    {"equipmentIndex": 113, "original_ot": "1101011", "work_date": "2013-01-15", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "El lazo Nº3 de la fibra optica esta en fallo,importante normalizar pues coge el trafo de servicios y no deja actuar sobre las tomas del trafo."},
    {"equipmentIndex": 111, "original_ot": "1101046", "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a fundir."},
    {"equipmentIndex": 114, "original_ot": "1101047", "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se realizan trabajos de piquera\r\nSe ponen rectificadores independientes y se sacan los filtros\r\nSe cambia la caña y la linea del Catfis.\r\nSe revisan las tierras de la boveda (bien)."},
    {"equipmentIndex": 115, "original_ot": "1101048", "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se quita la alimentacion general en la viga de la grua para trabajos mecanicos."},
    {"equipmentIndex": 35, "original_ot": "1101049", "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se producen sobretensiones en los cuatro rectificadores al principio de la colada y cuando se normaliza fallo de hilo en el electrodo Nº2.Se desconecta el electrodo y con 20MW se normaliza."},
    {"equipmentIndex": 116, "original_ot": "1101050", "work_date": "2013-01-15", "shift": "manana", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se ha sacado un magnetico de 2A para la tarjeta F107,se deja en el CCM de HE1.Pendiente colocar con tiempo pues puede haber problemas para colocarlo."},
    {"equipmentIndex": 118, "original_ot": "1101089", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se modifica el paro por nivel alto del 65 al 95 para permitir subir material de la tolva y vaciarla. Se deja normalizado."},
    {"equipmentIndex": 119, "original_ot": "1101090", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se modifican los valores de nivel alto para permitir meter el material que habia quedado en la tolva de camiones. Queda normalizado."},
    {"equipmentIndex": 120, "original_ot": "1101091", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No funcionaban las comunicaciones entre el PLC y More. La tarjeta bitbus no marcaba fallo pero monitorizando los modulos salia error. Se aprovecha cuando gunitan para resetear el PLC y se normaliza."},
    {"equipmentIndex": 109, "original_ot": "1101092", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Tras entregar la grúa los mecanicos, se mete tensión y se prueba. Se entrega a produccion."},
    {"equipmentIndex": 121, "original_ot": "1101093", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Sobre las 20:00h con 36000kw avisan de que estan en cero el 1 y 2, se rearma y sale fallo cable en el 2, rearman pero sigue en cero. Se deshabilita y se conecta con 45000kw entrando bien. Sigue en independientes. La modificación de suma y puesta de consignas a cero por fallo cable parece haber funcionado bien."},
    {"equipmentIndex": 122, "original_ot": "1101094", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "No arrancaba y estaba el variador con consigna del 25%. No se llega a encontrar otra forma de arrancar que resetear el variador y luego arranca al 100% y bien."},
    {"equipmentIndex": 51, "original_ot": "1101095", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se saca el conector de la bobina de la TR1.1 por necesidades de producción. Más tarde se mete."},
    {"equipmentIndex": 123, "original_ot": "1101099", "work_date": "2013-01-15", "shift": "tarde", "responsible_group": "4", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "El operator redundante sigue sin ver los valores de aditivos. Se cree que hay que resetear el PLC de aditivos para ver si engancha. Para cuando se tenga el suficiente tiempo parado el horno y que de margen."},
    {"equipmentIndex": 124, "original_ot": "1101110", "work_date": "2013-01-16", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se encuentran parados Filtros 4 y 10. Rearme térmico."},
    {"equipmentIndex": 27, "original_ot": "1101114", "work_date": "2013-01-16", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "HE1 : Se deja normalizado ECu y se meten filtros de  Iberdrola.\r\nTrafo de servicios en toma 8"},
    {"equipmentIndex": 0, "original_ot": "1101115", "work_date": "2013-01-16", "shift": "noche", "responsible_group": "3", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se revisan puntos del preventivo semanal."},
    {"equipmentIndex": 109, "original_ot": "1101128", "work_date": "2013-01-16", "shift": "manana", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se saca la alimentacion general de la grua para realizar trabajos de mantenimiento mecánico. Posteriormente se vuelve a normalizar."},
    {"equipmentIndex": 123, "original_ot": "1101129", "work_date": "2013-01-16", "shift": "manana", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se rearma el alumbrado de la cota cero (estaciones de regulacion de gas y oxígeno)."},
    {"equipmentIndex": 39, "original_ot": "1101130", "work_date": "2013-01-16", "shift": "manana", "responsible_group": "1", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Se rearma la celda de maniobra de 30KV."},
    {"equipmentIndex": 126, "original_ot": "1101198", "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a calentar cuchara."},
    {"equipmentIndex": 64, "original_ot": "1101199", "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "No funcionaba ninguna maniobra,se encuentra flojo el comun de la seta a las maniobras.Se aprieta y se normaliza."},
    {"equipmentIndex": 127, "original_ot": "1101203", "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "AVERIA_ELECTRICA", "work_performed": "Nos comenta el operador que no les marca el peso la linea Nº1,comprobamos que el inductivo del contador esta marcando fijo y no cambia.Se saca uno del almacen y se coloca,se deja la linea marcando el peso."},
    {"equipmentIndex": 114, "original_ot": "1101204", "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se encuentra un tramo de la bandeja que lleva los cables de las PT de la cuba panelable suelta,se coloca manta de aislamiento y los mecanicos sueldan el tramo con chapa.Se deja operativo."},
    {"equipmentIndex": 128, "original_ot": "1101205", "work_date": "2013-01-16", "shift": "tarde", "responsible_group": "5", "had_downtime": false, "cause": "TRABAJO_ELECTRICO", "work_performed": "Se rearma 30KV para comenzar a fundir."}
];

db.equipment.createIndex({ center: 1, installation: 1, machine: 1, component: 1 }, { unique: true });
db.work_reports.createIndex(
    { original_ot: 1 },
    { unique: true, partialFilterExpression: { original_ot: { $type: "string" } } },
);

// Los partes originales carecen de autor. Esta cuenta inactiva identifica la importación histórica.
const created_at = new Date();
const archiveUser = db.users.findOneAndUpdate(
    { username: "archivo-2013", email: "archivo-2013@example.invalid", is_active: false },
    { $setOnInsert: { role: "user", password_hash: "$2b$10$H21fuuwkCPllQ8T2SpbTDO0cFtQYWfSLLENWTo3osOBqmsK6ICmhe", created_at } },
    { upsert: true, returnDocument: "after" },
);

const equipmentByKey = new Map();
const equipmentIds = locations.map(location => {
    const key = JSON.stringify(location);
    if (equipmentByKey.has(key)) {
        return equipmentByKey.get(key);
    }
    const equipment = db.equipment.findOneAndUpdate(
        location,
        { $setOnInsert: { is_active: true, created_at } },
        { upsert: true, returnDocument: "after" },
    );
    equipmentByKey.set(key, equipment._id);
    return equipment._id;
});

const seenEquipment = new Set();
for (const { equipmentIndex, ...report } of reports) {
    const location = locations[equipmentIndex];
    const equipmentKey = JSON.stringify([
        location.center,
        location.installation,
        location.machine,
        location.component,
    ]);
    if (seenEquipment.has(equipmentKey)) {
        continue;
    }
    seenEquipment.add(equipmentKey);
    db.work_reports.updateOne(
        { original_ot: report.original_ot },
        { $setOnInsert: {
            ...report,
            work_date: new Date(report.work_date + "T00:00:00.000Z"),
            equipment_id: equipmentIds[equipmentIndex],
            created_by_user_id: archiveUser._id,
            created_at,
        } },
        { upsert: true },
    );
}
