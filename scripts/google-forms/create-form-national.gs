/**
 * ============================================================================
 * 1RA FERIA DE PROYECTOS DE VENEZUELA 2027 — PARTICIPANTES NACIONALES (USO INTERNO)
 * Rotary International Distritos 4370 y 4380
 * Hotel Sede Oficial: Sunsol Unik Luxury Hotel, Isla de Margarita (4–7 Marzo 2027)
 * ============================================================================
 *
 * CORRECCIÓN APLICADA (Instrucción de Elías Rajbe):
 * - Plan A Habitación Sencilla: USD 949,00 (corregido de USD 999,00).
 *
 * CÓMO EJECUTAR:
 * 1. Abre https://script.new (en tu cuenta Google, ej. codeatd@gmail.com)
 * 2. Pega todo este archivo en Code.gs y guarda.
 * 3. (Opcional) Agrega los correos de Pedro y Elías en COLLABORATOR_EMAILS.
 * 4. Ejecuta la función `createNationalForm` y acepta los permisos.
 * 5. Copia el enlace público y del Google Sheet desde el Registro de Ejecución.
 *    (Este enlace se maneja únicamente por redes/WhatsApp — NO va en la web pública).
 */

var COLLABORATOR_EMAILS = [
  // 'elias@example.com',
  // 'pedro@example.com',
];

function createNationalForm() {
  var sheet = SpreadsheetApp.create(
    '1ra Feria de Proyectos de Venezuela 2027 — Inscripciones Nacionales'
  );

  var form = FormApp.create(
    '1ra Feria de Proyectos de Venezuela 2027 — Inscripción Participantes Nacionales'
  );

  form.setTitle('Formato de Inscripción — 1ra Feria de Proyectos de Venezuela (Participantes Nacionales)');
  form.setDescription(
    'Distritos 4370 y 4380 de Rotary International\n' +
    'Isla de Margarita · 4, 5, 6 y 7 de Marzo de 2027\n' +
    'Hotel Sede Oficial: Sunsol Unik Luxury Hotel (Pampatar)\n\n' +
    'RESUMEN DE PLANES Y TARIFAS POR PERSONA:\n' +
    '• PLAN A (Full Evento CON Alojamiento en Hotel Sede — 3 noches con desayuno, traslados aeropuerto, 2 cenas, 2 almuerzos, Exhibición y Paseo Full Day):\n' +
    '   - Habitación Sencilla: USD 949,00\n' +
    '   - Habitación Doble: USD 724,00\n' +
    '   - Habitación Triple: USD 670,00\n' +
    '• PLAN B (Full Evento SIN Alojamiento — 2 cenas, 2 almuerzos, Exhibición y Paseo Full Day): USD 439,00\n' +
    '• PLAN C (Actividades específicas desde USD 70,00 hasta USD 369,00)'
  );
  form.setCollectEmail(true);
  form.setAllowResponseEdits(true);
  form.setProgressBar(true);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  var emailValidation = FormApp.createTextValidation()
    .requireTextIsEmail()
    .setHelpText('Por favor ingrese un correo electrónico válido.')
    .build();

  // --- SECCIÓN 1: DATOS PERSONALES ---
  form.addSectionHeaderItem()
    .setTitle('1. Datos del Participante Nacional')
    .setHelpText('Complete sus datos personales y de su Club Rotario.');

  form.addTextItem().setTitle('Nombres').setRequired(true);
  form.addTextItem().setTitle('Apellidos').setRequired(true);
  form.addTextItem().setTitle('Nacionalidad').setRequired(true);
  form.addTextItem().setTitle('Número de Cédula').setRequired(true);

  var isRotarian = form.addMultipleChoiceItem()
    .setTitle('¿Es socio de un Club Rotario?')
    .setRequired(true);
  isRotarian.setChoices([
    isRotarian.createChoice('Sí'),
    isRotarian.createChoice('No'),
  ]);

  form.addTextItem()
    .setTitle('Nombre de su Club Rotario')
    .setHelpText('Deje en blanco si no es socio de un Club Rotario.')
    .setRequired(false);

  var districtQ = form.addMultipleChoiceItem()
    .setTitle('Distrito')
    .setRequired(false);
  districtQ.setChoices([
    districtQ.createChoice('Distrito 4370'),
    districtQ.createChoice('Distrito 4380'),
  ]);
  districtQ.showOtherOption(true);

  form.addTextItem()
    .setTitle('País')
    .setHelpText('Ejemplo: Venezuela')
    .setRequired(true);

  var wantsHotelQ = form.addMultipleChoiceItem()
    .setTitle('¿Usted desea hospedarse en el Hotel Sede de la Feria (Sunsol Unik Luxury Hotel)?')
    .setRequired(true);

  // --- SECCIÓN 2A: PLAN A (CON ALOJAMIENTO EN HOTEL SEDE) ---
  var secPlanA = form.addPageBreakItem()
    .setTitle('2A. PLAN A — Participación Full Evento con Alojamiento en Hotel Sede')
    .setHelpText(
      'Incluye: Traslados Aeropuerto – Hotel – Aeropuerto, 3 noches de alojamiento con desayuno incluido en Sunsol Unik Luxury Hotel, ' +
      '2 cenas, 2 almuerzos, Participación en Exhibición de Proyectos y Paseo Turístico Full Day por la Isla de Margarita.'
    );

  var roomTypeA = form.addMultipleChoiceItem()
    .setTitle('Tipo de Ocupación de su Habitación de Hotel — PLAN A (Precio por persona)')
    .setRequired(true);
  roomTypeA.setChoices([
    roomTypeA.createChoice('PLAN A — Habitación Sencilla: USD 949,00 por persona'),
    roomTypeA.createChoice('PLAN A — Habitación Doble: USD 724,00 por persona'),
    roomTypeA.createChoice('PLAN A — Habitación Triple: USD 670,00 por persona'),
  ]);

  var travelCompanionQ = form.addMultipleChoiceItem()
    .setTitle('Para compartir habitación: ¿Viaja solo o acompañado?')
    .setRequired(true);

  // --- SECCIÓN 2A-1: ACOMPAÑANTE #1 ---
  var secComp1 = form.addPageBreakItem()
    .setTitle('Datos del Acompañante #1')
    .setHelpText('Complete los datos de su primer acompañante para compartir habitación.');

  form.addTextItem().setTitle('Acompañante #1 — Nombres').setRequired(true);
  form.addTextItem().setTitle('Acompañante #1 — Apellidos').setRequired(true);
  form.addTextItem().setTitle('Acompañante #1 — Nacionalidad').setRequired(true);
  form.addTextItem().setTitle('Acompañante #1 — Número de Cédula').setRequired(true);
  var comp1Rot = form.addMultipleChoiceItem()
    .setTitle('Acompañante #1 — ¿Es socio de un Club Rotario?')
    .setRequired(true);
  comp1Rot.setChoices([comp1Rot.createChoice('Sí'), comp1Rot.createChoice('No')]);
  form.addTextItem().setTitle('Acompañante #1 — Nombre de su Club Rotario').setRequired(false);
  form.addTextItem().setTitle('Acompañante #1 — Distrito').setRequired(false);
  form.addTextItem().setTitle('Acompañante #1 — País').setRequired(true);

  var hasComp2Q = form.addMultipleChoiceItem()
    .setTitle('¿Desea registrar un segundo acompañante (Acompañante #2)?')
    .setRequired(true);

  // --- SECCIÓN 2A-2: ACOMPAÑANTE #2 ---
  var secComp2 = form.addPageBreakItem()
    .setTitle('Datos del Acompañante #2')
    .setHelpText('Complete los datos de su segundo acompañante para compartir habitación.');

  form.addTextItem().setTitle('Acompañante #2 — Nombres').setRequired(true);
  form.addTextItem().setTitle('Acompañante #2 — Apellidos').setRequired(true);
  form.addTextItem().setTitle('Acompañante #2 — Nacionalidad').setRequired(true);
  form.addTextItem().setTitle('Acompañante #2 — Número de Cédula').setRequired(true);
  var comp2Rot = form.addMultipleChoiceItem()
    .setTitle('Acompañante #2 — ¿Es socio de un Club Rotario?')
    .setRequired(true);
  comp2Rot.setChoices([comp2Rot.createChoice('Sí'), comp2Rot.createChoice('No')]);
  form.addTextItem().setTitle('Acompañante #2 — Nombre de su Club Rotario').setRequired(false);
  form.addTextItem().setTitle('Acompañante #2 — Distrito').setRequired(false);
  form.addTextItem().setTitle('Acompañante #2 — País').setRequired(true);

  // --- SECCIÓN 2B: PLANES SIN ALOJAMIENTO (PLAN B o PLAN C) ---
  var secNoHotel = form.addPageBreakItem()
    .setTitle('2B. Planes de Participación SIN Alojamiento en Hotel Sede')
    .setHelpText('Seleccione si desea el Plan B (Full Evento sin Hotel) o elegir actividades específicas del Plan C.');

  var noHotelPlanQ = form.addMultipleChoiceItem()
    .setTitle('¿Qué modalidad sin alojamiento desea seleccionar?')
    .setRequired(true);

  // --- SECCIÓN 2C: ACTIVIDADES ESPECÍFICAS (PLAN C) ---
  var secPlanC = form.addPageBreakItem()
    .setTitle('2C. PLAN C — Planes en Actividades Específicas')
    .setHelpText('Marque una o varias actividades específicas en las que desea participar.');

  var planCChoices = form.addCheckboxItem()
    .setTitle('Seleccione las opciones del PLAN C que desea reservar')
    .setRequired(true);
  planCChoices.setChoices([
    planCChoices.createChoice(
      'c.1. Participación en la Cena del jueves 04/03 (no incluye traslado al restaurante) — USD 70,00'
    ),
    planCChoices.createChoice(
      'c.2. Participación el día de la Exhibición de Proyectos con almuerzo incluido — USD 155,00'
    ),
    planCChoices.createChoice(
      'c.3. Participación en todos los eventos sin Alojamiento y sin Paseo Turístico Full Day (2 cenas, 2 almuerzos y Exhibición de Proyectos) — USD 369,00'
    ),
    planCChoices.createChoice(
      'c.4. Participación en el Paseo Turístico Full Day por la Isla de Margarita, sábado 06/03 con almuerzo incluido — USD 70,00'
    ),
    planCChoices.createChoice(
      'c.5. Participación en la Cena del viernes 05/03 (no incluye traslado al restaurante) — USD 70,00'
    ),
    planCChoices.createChoice(
      'c.6. Costo Especial para el Representante del Club Rotario encargado de Exponer el Proyecto (incluye almuerzo) — USD 100,00'
    ),
  ]);

  // --- SECCIÓN 3: CONTACTO, LOGÍSTICA DE VUELOS Y ALIMENTACIÓN ---
  var secLogistics = form.addPageBreakItem()
    .setTitle('3. Contacto, Logística de Vuelos y Alimentación');

  // Asegurar que la sección Acompañante #2 salte directo a Logística (y no caiga en 2B)
  secComp2.setGoToPage(secLogistics);

  // Configurar ramificaciones condicionales
  wantsHotelQ.setChoices([
    wantsHotelQ.createChoice('Sí — Deseo hospedarme en el Hotel Sede (Plan A)', secPlanA),
    wantsHotelQ.createChoice('No — Participación sin alojamiento en Hotel Sede (Plan B o Plan C)', secNoHotel),
  ]);

  travelCompanionQ.setChoices([
    travelCompanionQ.createChoice('Solo', secLogistics),
    travelCompanionQ.createChoice('Acompañado (1 o 2 acompañantes)', secComp1),
  ]);

  hasComp2Q.setChoices([
    hasComp2Q.createChoice('No — Continuar a Contacto y Logística', secLogistics),
    hasComp2Q.createChoice('Sí — Registrar Acompañante #2', secComp2),
  ]);

  noHotelPlanQ.setChoices([
    noHotelPlanQ.createChoice(
      'PLAN B: Participación Full Evento SIN Alojamiento (2 cenas, 2 almuerzos, Exhibición de Proyectos y Paseo Turístico Full Day) — USD 439,00 por persona',
      secLogistics
    ),
    noHotelPlanQ.createChoice(
      'PLAN C: Seleccionar actividades específicas (c.1 a c.6)',
      secPlanC
    ),
  ]);

  var contactPref = form.addMultipleChoiceItem()
    .setTitle('Método de Preferencia para Contacto')
    .setRequired(true);
  contactPref.setChoices([
    contactPref.createChoice('Teléfono (WhatsApp)'),
    contactPref.createChoice('Correo Electrónico'),
  ]);

  form.addTextItem()
    .setTitle('Teléfono para contacto (WhatsApp)')
    .setHelpText('Ejemplo: +58 412 123 4567')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Correo Electrónico para Contacto')
    .setValidation(emailValidation)
    .setRequired(true);

  form.addDateItem()
    .setTitle('Fecha de Llegada')
    .setHelpText('Fechas de la Feria: 4, 5, 6 y 7 de marzo de 2027')
    .setRequired(true);

  var domFlightIn = form.addMultipleChoiceItem()
    .setTitle('¿Requiere asistencia con Vuelo Nacional hasta la Isla de Margarita?')
    .setRequired(true);
  domFlightIn.setChoices([domFlightIn.createChoice('Sí'), domFlightIn.createChoice('No')]);

  form.addDateItem()
    .setTitle('Fecha de Salida')
    .setRequired(true);

  var domFlightOut = form.addMultipleChoiceItem()
    .setTitle('¿Requiere asistencia para la compra de vuelos desde Isla de Margarita?')
    .setRequired(true);
  domFlightOut.setChoices([domFlightOut.createChoice('Sí'), domFlightOut.createChoice('No')]);

  var dietQ = form.addMultipleChoiceItem()
    .setTitle('¿Tiene alguna restricción alimentaria?')
    .setRequired(true);
  dietQ.setChoices([dietQ.createChoice('Sí'), dietQ.createChoice('No')]);

  form.addParagraphTextItem()
    .setTitle('Especifique su dieta alimentaria requerida o si tiene alguna alergia (usted o alguno de sus acompañantes)')
    .setRequired(false);

  // --- SECCIÓN 4: FORMA DE PAGO ---
  form.addPageBreakItem()
    .setTitle('4. Forma de Pago')
    .setHelpText('Recibirá la información complementaria para concretar el pago en su correo electrónico.');

  var paymentQ = form.addMultipleChoiceItem()
    .setTitle('Forma de Pago Preferida')
    .setRequired(true);
  paymentQ.setChoices([
    paymentQ.createChoice('Tarjeta de Crédito: Visa (cobro adicional de 6% de Fee TC)'),
    paymentQ.createChoice('Tarjeta de Crédito: MasterCard (cobro adicional de 6% de Fee TC)'),
    paymentQ.createChoice('ZELLE'),
    paymentQ.createChoice('Transferencia Bancaria en USD'),
    paymentQ.createChoice('Transferencia Bancaria en Bs'),
    paymentQ.createChoice('Pago Móvil'),
  ]);

  form.setConfirmationMessage(
    'Gracias por su registro en la 1ra Feria de Proyectos de Venezuela Distritos 4370 y 4380.\n\n' +
    'Usted recibirá información complementaria para el pago de sus requerimientos en su correo electrónico.\n\n' +
    '“Dar de sí antes de pensar en sí”'
  );

  // Guardar en carpeta de Drive
  var folders = DriveApp.getFoldersByName('Rotary Project Fair VE 2027 — Forms');
  var folder = folders.hasNext()
    ? folders.next()
    : DriveApp.createFolder('Rotary Project Fair VE 2027 — Forms');

  DriveApp.getFileById(form.getId()).moveTo(folder);
  DriveApp.getFileById(sheet.getId()).moveTo(folder);

  if (COLLABORATOR_EMAILS.length > 0) {
    COLLABORATOR_EMAILS.forEach(function (email) {
      if (!email) return;
      folder.addEditor(email);
      sheet.addEditor(email);
      form.addEditor(email);
    });
  }

  Logger.log('====================================================================');
  Logger.log('¡LISTO! FORMULARIO NACIONAL Y HOJA DE RESPUESTAS CREADOS');
  Logger.log('====================================================================');
  Logger.log('FORMULARIO NACIONAL (Enlace para redes): ' + form.getPublishedUrl());
  Logger.log('FORMULARIO NACIONAL (Edición):           ' + form.getEditUrl());
  Logger.log('HOJA DE RESPUESTAS (Google Sheet):       ' + sheet.getUrl());
  Logger.log('CARPETA EN DRIVE:                        ' + folder.getUrl());
  Logger.log('====================================================================');
}
