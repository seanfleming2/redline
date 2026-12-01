/**
 * Creates the Google Form used to collect ratings for the redline skill,
 * plus a linked responses Sheet.
 *
 * How to run:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Replace the editor contents with this file and click Save.
 *   3. Choose createRedlineFeedbackForm in the function menu and click Run.
 *      Google will ask you to authorise access to Forms and Sheets.
 *   4. Open "Execution log" and copy the four links it prints.
 *
 * The form collects no email addresses. If you forked the skill, run this in
 * your own account and put your pre-filled link in SKILL.md.
 */
function createRedlineFeedbackForm() {
  const form = FormApp.create('Redline Skill Feedback');
  form
    .setDescription(
      'Rate a review from the redline Claude skill. Takes under a minute. ' +
      "Please don't paste links to private work or confidential details: describe the problem instead."
    )
    .setCollectEmail(false)
    .setAllowResponseEdits(false)
    .setLimitOneResponsePerUser(false)
    .setShowLinkToRespondAgain(true)
    .setConfirmationMessage('Thanks. Every response is read and used to improve the skill.');

  // Workspace accounts restrict forms to the organisation by default.
  // This lets people outside it respond, where your admin allows that.
  try { form.setRequireLogin(false); } catch (e) { console.log('setRequireLogin not available: ' + e); }
  try { form.setPublished(true); } catch (e) { console.log('setPublished not available: ' + e); }
  form.setAcceptingResponses(true);

  const rating = form.addScaleItem()
    .setTitle('How useful was the review?')
    .setBounds(1, 5)
    .setLabels('Not useful', 'Very useful')
    .setRequired(true);

  const input = form.addMultipleChoiceItem()
    .setTitle('What did you have reviewed?')
    .setChoiceValues([
      'Website or live URL',
      'Screenshots or exported frames',
      'Figma file',
      'Slide deck',
      'PRD, spec or brief',
      'System prompt or agent config',
    ])
    .showOtherOption(true);

  const band = form.addMultipleChoiceItem()
    .setTitle('What score band did it give?')
    .setChoiceValues(['Deliberate (0-19)', 'A few defaults (20-39)', 'Templated (40-69)', 'Screams AI (70-100)', 'No score', 'Not sure']);

  const scoreFair = form.addMultipleChoiceItem()
    .setTitle('Was the score fair?')
    .setChoiceValues(['About right', 'Too high: it looked more deliberate than that', 'Too low: it looked more AI than that', 'Not sure']);

  const aiProduct = form.addMultipleChoiceItem()
    .setTitle('Did it review the experience of an AI product?')
    .setChoiceValues(['Yes', 'No', 'Not sure']);

  const wrong = form.addCheckboxItem()
    .setTitle('What went wrong?')
    .setHelpText('Tick all that apply.')
    .setChoiceValues([
      'Missed obvious AI tells',
      'Flagged deliberate choices as defaults',
      'Findings too vague to act on',
      "Suggested changes that don't fit the brand or product",
      'Copy rewrites sounded off or added new AI habits',
      'Severity was wrong',
      'Experience review missed the point or stretched to fit',
      'Reported a rendering or capture problem as a real bug',
      'Report too long or padded',
      'Nothing, it was good',
    ])
    .showOtherOption(true);

  const details = form.addParagraphTextItem()
    .setTitle('What should it have done differently?')
    .setHelpText("Describe the problem in your own words. Please don't paste confidential details or private links.");

  form.addParagraphTextItem()
    .setTitle('Example (optional)')
    .setHelpText('A short example that shows the problem, only if it is safe to share. Remove names, clients and anything confidential.');

  const version = form.addTextItem()
    .setTitle('Skill version')
    .setHelpText('Filled in automatically. Leave as is.');

  const sheet = SpreadsheetApp.create('Redline Skill Feedback (responses)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  // A pre-filled link with sample values, so the skill can learn each
  // field's entry ID. The values are placeholders the skill swaps out.
  const prefilled = form.createResponse()
    .withItemResponse(rating.createResponse(3))
    .withItemResponse(input.createResponse('Website or live URL'))
    .withItemResponse(band.createResponse('Templated (40-69)'))
    .withItemResponse(scoreFair.createResponse('About right'))
    .withItemResponse(aiProduct.createResponse('No'))
    .withItemResponse(wrong.createResponse(['Missed obvious AI tells']))
    .withItemResponse(details.createResponse('DETAILS'))
    .withItemResponse(version.createResponse('VERSION'))
    .toPrefilledUrl();

  console.log('Form to share:      ' + form.getPublishedUrl());
  console.log('Edit the form:      ' + form.getEditUrl());
  console.log('Responses sheet:    ' + sheet.getUrl());
  console.log('Pre-filled link:    ' + prefilled);
}
