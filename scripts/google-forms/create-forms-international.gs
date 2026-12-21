/**
 * ============================================================================
 * 1ST VENEZUELA PROJECT FAIR 2027 — INTERNATIONAL REGISTRATION FORMS (EN & ES)
 * Rotary International Districts 4370 & 4380
 * Official Venue: Sunsol Unik Luxury Hotel, Isla de Margarita (March 4–7, 2027)
 * ============================================================================
 *
 * HOW TO RUN:
 * 1. Go to https://script.new (signed into your Google account, e.g. codeatd@gmail.com)
 * 2. Paste this entire file into Code.gs and click Save.
 * 3. (Optional) Add Pedro & Elías's Gmail addresses to COLLABORATOR_EMAILS below.
 * 4. Select function `createInternationalForms` and click Run (grant permissions).
 * 5. Check the Execution Log at the bottom for:
 *    - International Form (ENGLISH) Public URL  -> paste into src/data/links.ts
 *    - International Form (SPANISH) Public URL  -> paste into src/data/links.ts
 *    - Master Google Sheet URL (collects both EN & ES responses in one spreadsheet)
 */

// Optional: Add Gmail addresses to auto-share Edit access on Forms + Master Sheet
var COLLABORATOR_EMAILS = [
  // 'elias@example.com',
  // 'pedro@example.com',
];

function createInternationalForms() {
  // 1. Create a single Master Spreadsheet for all International Registrations
  var masterSheet = SpreadsheetApp.create(
    '1st Venezuela Project Fair 2027 — International Registrations (Master EN & ES)'
  );

  // 2. Build both English and Spanish Forms linked to the same Master Spreadsheet
  var enResult = buildInternationalFormEN_(masterSheet);
  var esResult = buildInternationalFormES_(masterSheet);

  // 3. Organize all assets in a dedicated Google Drive folder
  var folder = DriveApp.createFolder('Rotary Project Fair VE 2027 — Forms');
  DriveApp.getFileById(masterSheet.getId()).moveTo(folder);
  DriveApp.getFileById(enResult.form.getId()).moveTo(folder);
  DriveApp.getFileById(esResult.form.getId()).moveTo(folder);

  // 4. Optional collaborator sharing
  if (COLLABORATOR_EMAILS.length > 0) {
    COLLABORATOR_EMAILS.forEach(function (email) {
      if (!email) return;
      folder.addEditor(email);
      masterSheet.addEditor(email);
      enResult.form.addEditor(email);
      esResult.form.addEditor(email);
    });
  }

  // 5. Log all URLs cleanly
  Logger.log('====================================================================');
  Logger.log('SUCCESS! INTERNATIONAL FORMS & MASTER SHEET CREATED');
  Logger.log('====================================================================');
  Logger.log('ENGLISH FORM (Public URL for Website): ' + enResult.publishedUrl);
  Logger.log('ENGLISH FORM (Edit URL):               ' + enResult.editUrl);
  Logger.log('--------------------------------------------------------------------');
  Logger.log('SPANISH FORM (Public URL for Website): ' + esResult.publishedUrl);
  Logger.log('SPANISH FORM (Edit URL):               ' + esResult.editUrl);
  Logger.log('--------------------------------------------------------------------');
  Logger.log('MASTER RESPONSES SHEET:                ' + masterSheet.getUrl());
  Logger.log('DRIVE FOLDER:                          ' + folder.getUrl());
  Logger.log('====================================================================');
}

/**
 * Builds the English International Visitor Registration Form
 */
function buildInternationalFormEN_(masterSheet) {
  var form = FormApp.create(
    '1st Venezuela Project Fair 2027 — International Visitor Registration (EN)'
  );
  form.setTitle('1st Venezuela Project Fair — Registration Form (International Visitors)');
  form.setDescription(
    'Rotary International Districts 4370 & 4380\n' +
    'Margarita Island, Venezuela · March 4, 5, 6 & 7, 2027\n' +
    'Official Venue & Host Hotel: Sunsol Unik Luxury Hotel (Pampatar)\n\n' +
    'ALL-INCLUSIVE FAIR PACKAGE INCLUDES:\n' +
    '• Airport – Hotel – Airport transfers\n' +
    '• 3 nights accommodation with breakfast included at Sunsol Unik Luxury Hotel\n' +
    '• 2 official dinners & 2 lunches\n' +
    '• Full participation in the Project Fair Exhibition\n' +
    '• Full-Day Sightseeing Tour of Margarita Island\n\n' +
    'RATE PER PERSON:\n' +
    '• Single Room: USD 1,009.00\n' +
    '• Double Room: USD 770.00\n' +
    '• Triple Room: USD 712.00'
  );
  form.setCollectEmail(true);
  form.setAllowResponseEdits(true);
  form.setProgressBar(true);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, masterSheet.getId());

  var emailValidation = FormApp.createTextValidation()
    .requireTextIsEmail()
    .setHelpText('Please enter a valid email address.')
    .build();

  // --- SECTION 1: PERSONAL INFORMATION ---
  form.addSectionHeaderItem()
    .setTitle('1. Participant Information')
    .setHelpText('Please enter your personal and Rotary affiliation details.');

  form.addTextItem().setTitle('First Name(s)').setRequired(true);
  form.addTextItem().setTitle('Last Name(s)').setRequired(true);
  form.addTextItem().setTitle('Nationality').setRequired(true);
  form.addTextItem().setTitle('Passport Number').setRequired(true);

  var isRotarian = form.addMultipleChoiceItem()
    .setTitle('Are you a member of a Rotary Club?')
    .setRequired(true);
  isRotarian.setChoices([
    isRotarian.createChoice('Yes'),
    isRotarian.createChoice('No'),
  ]);

  form.addTextItem()
    .setTitle('Rotary Club Name')
    .setHelpText('Leave blank if you are not a Rotary Club member.')
    .setRequired(false);
  form.addTextItem()
    .setTitle('Rotary District')
    .setHelpText('e.g., 6990, 4170, etc. (Leave blank if not applicable)')
    .setRequired(false);
  form.addTextItem().setTitle('Country of Residence').setRequired(true);

  // --- SECTION 2: ACCOMMODATION & TRAVEL COMPANIONS ---
  var secAccommodation = form.addPageBreakItem()
    .setTitle('2. Hotel Accommodation & Room Sharing')
    .setHelpText(
      'Official Host Hotel: Sunsol Unik Luxury Hotel (5★, Pampatar, Margarita Island).\n' +
      'Package includes Airport–Hotel–Airport transfers, 3 nights with breakfast, 2 dinners, 2 lunches, Project Fair Exhibition, and Full-Day Island Tour.'
    );

  var roomType = form.addMultipleChoiceItem()
    .setTitle('Hotel Room Occupancy Type (Rate per person)')
    .setRequired(true);
  roomType.setChoices([
    roomType.createChoice('Single Room — USD 1,009.00 per person'),
    roomType.createChoice('Double Room — USD 770.00 per person'),
    roomType.createChoice('Triple Room — USD 712.00 per person'),
  ]);

  var travelCompanionQ = form.addMultipleChoiceItem()
    .setTitle('For room sharing: Are you traveling alone or with companions?')
    .setRequired(true);

  // Pre-create page breaks for conditional branching
  var secComp1 = form.addPageBreakItem()
    .setTitle('2A. Companion #1 Information')
    .setHelpText('Please complete the details of your first travel companion sharing the room.');

  form.addTextItem().setTitle('Companion #1 — First Name(s)').setRequired(true);
  form.addTextItem().setTitle('Companion #1 — Last Name(s)').setRequired(true);
  form.addTextItem().setTitle('Companion #1 — Nationality').setRequired(true);
  form.addTextItem().setTitle('Companion #1 — Passport Number').setRequired(true);
  var comp1Rot = form.addMultipleChoiceItem()
    .setTitle('Companion #1 — Member of a Rotary Club?')
    .setRequired(true);
  comp1Rot.setChoices([comp1Rot.createChoice('Yes'), comp1Rot.createChoice('No')]);
  form.addTextItem().setTitle('Companion #1 — Rotary Club Name').setRequired(false);
  form.addTextItem().setTitle('Companion #1 — District').setRequired(false);
  form.addTextItem().setTitle('Companion #1 — Country').setRequired(true);

  var hasComp2Q = form.addMultipleChoiceItem()
    .setTitle('Do you need to register a second companion (Companion #2)?')
    .setRequired(true);

  var secComp2 = form.addPageBreakItem()
    .setTitle('2B. Companion #2 Information')
    .setHelpText('Please complete the details of your second travel companion sharing the room.');

  form.addTextItem().setTitle('Companion #2 — First Name(s)').setRequired(true);
  form.addTextItem().setTitle('Companion #2 — Last Name(s)').setRequired(true);
  form.addTextItem().setTitle('Companion #2 — Nationality').setRequired(true);
  form.addTextItem().setTitle('Companion #2 — Passport Number').setRequired(true);
  var comp2Rot = form.addMultipleChoiceItem()
    .setTitle('Companion #2 — Member of a Rotary Club?')
    .setRequired(true);
  comp2Rot.setChoices([comp2Rot.createChoice('Yes'), comp2Rot.createChoice('No')]);
  form.addTextItem().setTitle('Companion #2 — Rotary Club Name').setRequired(false);
  form.addTextItem().setTitle('Companion #2 — District').setRequired(false);
  form.addTextItem().setTitle('Companion #2 — Country').setRequired(true);

  // --- SECTION 3: CONTACT, FLIGHTS & DIETARY REQUIREMENTS ---
  var secLogistics = form.addPageBreakItem()
    .setTitle('3. Contact, Flight Assistance & Dietary Requirements');

  // Wire branching
  travelCompanionQ.setChoices([
    travelCompanionQ.createChoice('Traveling Alone', secLogistics),
    travelCompanionQ.createChoice('Traveling Accompanied (1 or 2 companions)', secComp1),
  ]);
  hasComp2Q.setChoices([
    hasComp2Q.createChoice('No — Proceed to Contact & Flights', secLogistics),
    hasComp2Q.createChoice('Yes — Register Companion #2', secComp2),
  ]);

  var contactPref = form.addMultipleChoiceItem()
    .setTitle('Preferred Contact Method')
    .setRequired(true);
  contactPref.setChoices([
    contactPref.createChoice('Phone (WhatsApp)'),
    contactPref.createChoice('Email'),
  ]);

  form.addTextItem()
    .setTitle('Contact Phone Number (WhatsApp — include country code)')
    .setHelpText('Example: +1 305 555 0199')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Contact Email Address')
    .setValidation(emailValidation)
    .setRequired(true);

  form.addDateItem()
    .setTitle('Arrival Date')
    .setHelpText('Official Fair dates: March 4–7, 2027')
    .setRequired(true);

  var intlFlight = form.addMultipleChoiceItem()
    .setTitle('Do you require assistance with your International Flight?')
    .setRequired(true);
  intlFlight.setChoices([intlFlight.createChoice('Yes'), intlFlight.createChoice('No')]);

  var domFlightIn = form.addMultipleChoiceItem()
    .setTitle('Do you require assistance with a Domestic Flight to Margarita Island?')
    .setRequired(true);
  domFlightIn.setChoices([domFlightIn.createChoice('Yes'), domFlightIn.createChoice('No')]);

  form.addDateItem()
    .setTitle('Departure Date')
    .setRequired(true);

  var domFlightOut = form.addMultipleChoiceItem()
    .setTitle('Do you require assistance purchasing return flights from Margarita Island?')
    .setRequired(true);
  domFlightOut.setChoices([domFlightOut.createChoice('Yes'), domFlightOut.createChoice('No')]);

  var dietQ = form.addMultipleChoiceItem()
    .setTitle('Do you (or any of your companions) have any dietary restrictions or food allergies?')
    .setRequired(true);
  dietQ.setChoices([dietQ.createChoice('Yes'), dietQ.createChoice('No')]);

  form.addParagraphTextItem()
    .setTitle('If yes, please specify your required diet or allergies (for you or your companions)')
    .setRequired(false);

  // --- SECTION 4: PAYMENT & PRE/POST FAIR TOURS ---
  form.addPageBreakItem()
    .setTitle('4. Payment Method & Optional Pre/Post-Fair Tours');

  var paymentQ = form.addMultipleChoiceItem()
    .setTitle('Preferred Payment Method')
    .setHelpText('Payment instructions will be sent securely to your email upon registration.')
    .setRequired(true);
  paymentQ.setChoices([
    paymentQ.createChoice('Credit Card — Visa'),
    paymentQ.createChoice('Credit Card — MasterCard'),
  ]);

  var toursQ = form.addCheckboxItem()
    .setTitle('Would you like to join an optional Pre or Post-Fair Tourism Program?')
    .setHelpText('Select one or more destinations of interest, or select None.')
    .setRequired(true);
  toursQ.setChoices([
    toursQ.createChoice('Visit to Canaima National Park (Angel Falls)'),
    toursQ.createChoice('Visit to Los Roques Archipelago'),
    toursQ.createChoice('Visit to Caracas & El Ávila'),
    toursQ.createChoice('I do not wish an additional pre or post-fair tourism program'),
  ]);

  form.setConfirmationMessage(
    'Thank you for registering for the 1st Venezuela Project Fair (Rotary International Districts 4370 & 4380).\n\n' +
    'You will receive complementary information and payment instructions for your selections via email.\n\n' +
    '“Service Above Self”'
  );

  return {
    form: form,
    publishedUrl: form.getPublishedUrl(),
    editUrl: form.getEditUrl(),
  };
}

/**
 * Builds the Spanish International Visitor Registration Form
 */
function buildInternationalFormES_(masterSheet) {
  var form = FormApp.create(
    '1ra Feria de Proyectos de Venezuela 2027 — Inscripción Visitantes Internacionales (ES)'
  );
  form.setTitle('Formato de Inscripción — 1ra Feria de Proyectos de Venezuela (Visitantes Internacionales)');
  form.setDescription(
    'Distritos 4370 y 4380 de Rotary International\n' +
    'Isla de Margarita, Venezuela · 4, 5, 6 y 7 de Marzo de 2027\n' +
    'Sede Oficial y Alojamiento: Sunsol Unik Luxury Hotel (Pampatar)\n\n' +
    'COSTO DE LA FERIA — INCLUYE:\n' +
    '• Traslados Aeropuerto – Hotel – Aeropuerto\n' +
    '• 3 noches de alojamiento con desayuno incluido en Sunsol Unik Luxury Hotel\n' +
    '• 2 cenas y 2 almuerzos oficiales\n' +
    '• Participación en Exhibición de Proyectos\n' +
    '• Paseo Turístico Full Day por la Isla de Margarita\n\n' +
    'PRECIO POR PERSONA:\n' +
    '• Habitación Sencilla: USD 1,009.00\n' +
    '• Habitación Doble: USD 770.00\n' +
    '• Habitación Triple: USD 712.00'
  );
  form.setCollectEmail(true);
  form.setAllowResponseEdits(true);
  form.setProgressBar(true);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, masterSheet.getId());

  var emailValidation = FormApp.createTextValidation()
    .requireTextIsEmail()
    .setHelpText('Por favor ingrese un correo electrónico válido.')
    .build();

  // --- SECCIÓN 1: DATOS PERSONALES ---
  form.addSectionHeaderItem()
    .setTitle('1. Datos del Participante Internacional')
    .setHelpText('Complete sus datos personales y de afiliación rotaria.');

  form.addTextItem().setTitle('Nombres').setRequired(true);
  form.addTextItem().setTitle('Apellidos').setRequired(true);
  form.addTextItem().setTitle('Nacionalidad').setRequired(true);
  form.addTextItem().setTitle('Número de Pasaporte').setRequired(true);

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
  form.addTextItem()
    .setTitle('Distrito')
    .setRequired(false);
  form.addTextItem().setTitle('País').setRequired(true);

  // --- SECCIÓN 2: ALOJAMIENTO Y ACOMPAÑANTES ---
  form.addPageBreakItem()
    .setTitle('2. Alojamiento y Acompañantes')
    .setHelpText(
      'Hotel Sede: Sunsol Unik Luxury Hotel (5★, Pampatar, Isla de Margarita).\n' +
      'Incluye traslados Aeropuerto–Hotel–Aeropuerto, 3 noches con desayuno, 2 cenas, 2 almuerzos, Exhibición de Proyectos y Paseo Turístico Full Day.'
    );

  var roomType = form.addMultipleChoiceItem()
    .setTitle('Tipo de Ocupación de su Habitación de Hotel (Precio por persona)')
    .setRequired(true);
  roomType.setChoices([
    roomType.createChoice('Habitación Sencilla — USD 1,009.00 por persona'),
    roomType.createChoice('Habitación Doble — USD 770.00 por persona'),
    roomType.createChoice('Habitación Triple — USD 712.00 por persona'),
  ]);

  var travelCompanionQ = form.addMultipleChoiceItem()
    .setTitle('Para compartir habitación: ¿Viaja solo o acompañado?')
    .setRequired(true);

  // Sección 2A: Acompañante #1
  var secComp1 = form.addPageBreakItem()
    .setTitle('2A. Datos del Acompañante #1')
    .setHelpText('Complete los datos de su primer acompañante para compartir habitación.');

  form.addTextItem().setTitle('Acompañante #1 — Nombres').setRequired(true);
  form.addTextItem().setTitle('Acompañante #1 — Apellidos').setRequired(true);
  form.addTextItem().setTitle('Acompañante #1 — Nacionalidad').setRequired(true);
  form.addTextItem().setTitle('Acompañante #1 — Número de Pasaporte').setRequired(true);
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

  // Sección 2B: Acompañante #2
  var secComp2 = form.addPageBreakItem()
    .setTitle('2B. Datos del Acompañante #2')
    .setHelpText('Complete los datos de su segundo acompañante para compartir habitación.');

  form.addTextItem().setTitle('Acompañante #2 — Nombres').setRequired(true);
  form.addTextItem().setTitle('Acompañante #2 — Apellidos').setRequired(true);
  form.addTextItem().setTitle('Acompañante #2 — Nacionalidad').setRequired(true);
  form.addTextItem().setTitle('Acompañante #2 — Número de Pasaporte').setRequired(true);
  var comp2Rot = form.addMultipleChoiceItem()
    .setTitle('Acompañante #2 — ¿Es socio de un Club Rotario?')
    .setRequired(true);
  comp2Rot.setChoices([comp2Rot.createChoice('Sí'), comp2Rot.createChoice('No')]);
  form.addTextItem().setTitle('Acompañante #2 — Nombre de su Club Rotario').setRequired(false);
  form.addTextItem().setTitle('Acompañante #2 — Distrito').setRequired(false);
  form.addTextItem().setTitle('Acompañante #2 — País').setRequired(true);

  // --- SECCIÓN 3: CONTACTO, VUELOS Y ALIMENTACIÓN ---
  var secLogistics = form.addPageBreakItem()
    .setTitle('3. Contacto, Logística de Vuelos y Alimentación');

  travelCompanionQ.setChoices([
    travelCompanionQ.createChoice('Solo', secLogistics),
    travelCompanionQ.createChoice('Acompañado (1 o 2 acompañantes)', secComp1),
  ]);
  hasComp2Q.setChoices([
    hasComp2Q.createChoice('No — Continuar a Contacto y Vuelos', secLogistics),
    hasComp2Q.createChoice('Sí — Registrar Acompañante #2', secComp2),
  ]);

  var contactPref = form.addMultipleChoiceItem()
    .setTitle('Método de Preferencia para Contacto')
    .setRequired(true);
  contactPref.setChoices([
    contactPref.createChoice('Teléfono (WhatsApp)'),
    contactPref.createChoice('Correo Electrónico'),
  ]);

  form.addTextItem()
    .setTitle('Teléfono para contacto (WhatsApp — incluya código de país)')
    .setHelpText('Ejemplo: +57 300 123 4567')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Correo Electrónico para Contacto')
    .setValidation(emailValidation)
    .setRequired(true);

  form.addDateItem()
    .setTitle('Fecha de Llegada')
    .setHelpText('Fechas de la Feria: 4, 5, 6 y 7 de marzo de 2027')
    .setRequired(true);

  var intlFlight = form.addMultipleChoiceItem()
    .setTitle('¿Requiere asistencia con su Vuelo Internacional?')
    .setRequired(true);
  intlFlight.setChoices([intlFlight.createChoice('Sí'), intlFlight.createChoice('No')]);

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

  // --- SECCIÓN 4: FORMA DE PAGO Y PROGRAMAS TURÍSTICOS ---
  form.addPageBreakItem()
    .setTitle('4. Forma de Pago y Programas Turísticos Adicionales');

  var paymentQ = form.addMultipleChoiceItem()
    .setTitle('Forma de Pago')
    .setHelpText('Recibirá las instrucciones de pago en su correo electrónico.')
    .setRequired(true);
  paymentQ.setChoices([
    paymentQ.createChoice('Tarjeta de Crédito: Visa'),
    paymentQ.createChoice('Tarjeta de Crédito: MasterCard'),
  ]);

  var toursQ = form.addCheckboxItem()
    .setTitle('¿Desea algún programa turístico adicional Pre o Post Feria?')
    .setHelpText('Puede seleccionar uno o varios destinos de interés.')
    .setRequired(true);
  toursQ.setChoices([
    toursQ.createChoice('Visita a Canaima'),
    toursQ.createChoice('Visita a Los Roques'),
    toursQ.createChoice('Visita a Caracas'),
    toursQ.createChoice('No deseo programa turístico adicional pre o post Feria'),
  ]);

  form.setConfirmationMessage(
    'Gracias por su registro en la 1ra Feria de Proyectos de Venezuela Distritos 4370 y 4380.\n\n' +
    'Usted recibirá información complementaria para el pago de sus requerimientos en su correo electrónico.\n\n' +
    '“Dar de sí antes de pensar en sí”'
  );

  return {
    form: form,
    publishedUrl: form.getPublishedUrl(),
    editUrl: form.getEditUrl(),
  };
}
