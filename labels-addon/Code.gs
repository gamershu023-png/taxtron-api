/**
 * Belvoid Labels for Google Sheets. It reads the open spreadsheet and shows the label maker in a window.
 * The labels are made in that window, in the person's own browser. This script sends nothing anywhere.
 */
function onInstall(e) { onOpen(e); }

function onOpen(e) {
  SpreadsheetApp.getUi().createAddonMenu()
    .addItem('Make labels', 'openMaker')
    .addItem('Help', 'openHelp')
    .addToUi();
}

function openMaker() {
  var page = HtmlService.createHtmlOutputFromFile('Maker').setWidth(1180).setHeight(760);
  SpreadsheetApp.getUi().showModalDialog(page, 'Belvoid Labels');
}

function openHelp() {
  var page = HtmlService.createHtmlOutput('<p style="font:15px/1.5 Arial,sans-serif">Help is on <a href="https://belvoid.com/labels/help" target="_blank" rel="noopener">belvoid.com/labels/help</a>. You can also write to bliss@belvoid.com.</p>').setWidth(420).setHeight(110);
  SpreadsheetApp.getUi().showModalDialog(page, 'Belvoid Labels help');
}

/** The rows as they look on the screen: the selection if it is bigger than one cell, otherwise the whole sheet. */
function readSheet() {
  var sheet = SpreadsheetApp.getActiveSheet(), all = sheet.getDataRange(), picked = sheet.getActiveRange();
  var selected = Boolean(picked) && picked.getNumRows() > 1;
  var last = Math.min(all.getLastRow(), 20001);
  var top = selected ? picked.getRow() : 1, left = selected ? picked.getColumn() : 1;
  var height = Math.min(selected ? picked.getLastRow() : last, last) - top + 1;
  var width = Math.min(selected ? picked.getLastColumn() : all.getLastColumn(), all.getLastColumn()) - left + 1;
  if (height < 1 || width < 1) return { name: sheet.getName(), selected: selected, rows: [] };
  var rows = sheet.getRange(top, left, height, width).getDisplayValues();
  // Rows hidden by a filter are not printed. Google has to be asked about each row, so very long sheets are left as they are.
  if (sheet.getFilter() && height <= 3000) rows = rows.filter(function (r, i) { return !sheet.isRowHiddenByFilter(top + i); });
  return { name: sheet.getName(), selected: selected, rows: rows };
}

/** The design stays with the spreadsheet, the key with the person. */
function loadSettings() {
  return {
    settings: PropertiesService.getDocumentProperties().getProperty('design') || '',
    key: PropertiesService.getUserProperties().getProperty('key') || ''
  };
}
function saveSettings(text) {
  text = String(text || '');
  if (text.length < 9000) PropertiesService.getDocumentProperties().setProperty('design', text);
}
function saveKey(text) {
  var props = PropertiesService.getUserProperties();
  if (text) props.setProperty('key', String(text).slice(0, 500)); else props.deleteProperty('key');
}
