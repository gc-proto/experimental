/* Content checks for the Canada.ca Content Style Guide prototype.
 * Each check points to the rule it comes from. These are heuristics:
 * they flag text to review, they don't decide whether the text is wrong. */
var SG_CHECKS = [
  { rule: "wp7-2", num: "7.2", title: "Write descriptive links",
    label: "Vague link text", re: /\b(click here|click on|here|read more|learn more|more info)\b/gi,
    tip: "Make the link text describe where it goes, for example \"Apply for a passport\"." },
  { rule: "wp4-4-1", num: "4.4.1", title: "Latin abbreviations",
    label: "Latin abbreviation", re: /\b(e\.g\.|i\.e\.|etc\.)/gi,
    tip: "Write \"for example\", \"such as\" or \"that is\" instead." },
  { rule: "wp4-3", num: "4.3", title: "Symbols",
    label: "Ampersand", re: /\s&\s/g,
    tip: "Spell out \"and\", unless the ampersand is part of a proper name or an abbreviation like R&D." },
  { rule: "wp4-3", num: "4.3", title: "Symbols",
    label: "Percent spelled out", re: /\b(per ?cent)\b/gi,
    tip: "Use the % symbol: 20%." },
  { rule: "wp4-1-5", num: "4.1.5", title: "Hyphens and dashes",
    label: "Em dash", re: /—/g,
    tip: "Use a comma, or simplify the sentence, instead of an em dash." },
  { rule: "wp4-7", num: "4.7", title: "Dates",
    label: "Ordinal in a date", re: /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}(st|nd|rd|th)\b/g,
    tip: "Write the date without \"st\", \"nd\", \"rd\" or \"th\": July 31." },
  { rule: "wp4-7", num: "4.7", title: "Dates",
    label: "Dash in a date range", re: /\b(January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday)\b[^.\n]{0,12}?\s?[-–]\s?(\d{1,2}\b|January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)/g,
    tip: "Use \"to\" in date ranges: Monday to Friday, March 29 to April 4." },
  { rule: "wp4-7", num: "4.7", title: "Dates",
    label: "Quarter abbreviation", re: /\bQ[1-4]\b/g,
    tip: "Name the months instead: January to March 2016." },
  { rule: "wp4-8", num: "4.8", title: "Times",
    label: "Time format", re: /\b\d{1,2}(:\d{2})?\s?(a\.m\.|p\.m\.|AM|PM|A\.M\.|P\.M\.)/g,
    tip: "Write times as 4:30 pm or 9 am to 5 pm." },
  { rule: "wp4-9", num: "4.9", title: "Phone numbers",
    label: "Phone number format", re: /(\(\d{3}\)\s?\d{3}[-.\s]\d{4}|\b\d{3}[.\s]\d{3}[.\s]\d{4}\b|\b1\s\d{3}\s\d{3}\s\d{4}\b)/g,
    tip: "Use hyphens between the groups of digits: 613-999-9900." },
  { rule: "wp4-11", num: "4.11", title: "Words and expressions in transition",
    label: "Spelling in transition", re: /\b(web site|webpage|e-mail|on line|Web(?= ))\b/g,
    tip: "Write website, web page, email, online and web." },
  { rule: "wp4-5", num: "4.5", title: "Contractions",
    label: "Uncommon contraction", re: /\b(should've|could've|shouldn't|couldn't|wouldn't|mightn't|mustn't|it'll)\b/gi,
    tip: "Write these in full. Uncommon contractions are harder for people with low literacy skills." },
  { rule: "wp2-3", num: "2.3", title: "Use familiar words",
    label: "Less familiar wording", re: /\b(in order to|prior to|obtain|make a request|shall|utilize|commence)\b/gi,
    tip: "Use everyday words: to, before, get, ask, must, use, start." },
  { rule: "wp2-4-4", num: "2.4.4", title: "Use verbs instead of nouns formed from verbs",
    label: "Noun formed from a verb", re: /\b(submit your application|take into consideration|make a modification|is in need of|make a decision)\b/gi,
    tip: "Use the verb: apply, consider, modify, needs, decide." },
  { rule: "wp2-4-2", num: "2.4.2", title: "Avoid the passive voice",
    label: "Possible passive voice", re: /\b(is|are|was|were|be|been|being)\s+(\w+ed|given|taken|made|sent|done|seen|known)\b/gi,
    tip: "Check who is doing the action. Put the doer first: \"We approved your request.\"" },
  { rule: "wp3-1-2", num: "3.1.2", title: "Don't use the first person",
    label: "First person (\"I\" or \"my\")", re: /\b(I|my|My)\b(?! Service Canada Account)/g,
    tip: "Speak to the person with \"you\" and \"your\", not on their behalf." },
  { rule: "wp4-1", num: "4.1", title: "Capitalization and punctuation",
    label: "All caps", re: /\b[A-Z]{4,}(\s+[A-Z]{2,})+\b/g,
    tip: "Don't capitalize all the letters in words (abbreviations are an exception)." }
];

/* Sentence-level checks (2.6): run separately on each sentence or paragraph. */
var SG_LENGTH = {
  sentenceWords: 20,
  paragraphSentences: 3,
  rule: "wp2-6", num: "2.6", title: "Use short sentences and paragraphs"
};

function sgCheckText(text) {
  var found = [];
  SG_CHECKS.forEach(function (c) {
    c.re.lastIndex = 0;
    var m;
    while ((m = c.re.exec(text)) !== null) {
      found.push({ start: m.index, end: m.index + m[0].length, match: m[0], check: c });
      if (m[0].length === 0) { c.re.lastIndex++; }
    }
  });
  // Long sentences. Abbreviations like "e.g." and "a.m." don't end a sentence:
  // mask their periods (same length, so positions still match the original text).
  var masked = text.replace(/\b(e\.g|i\.e|a\.m|p\.m|etc|ext|no|Dr|Mr|Ms|Mrs|St|Ave|U\.S|Ph\.D)\./gi, function (m) {
    return m.replace(/\./g, "\u2024");
  });
  var sentRe = /[^.!?\n]+[.!?]?/g, s;
  while ((s = sentRe.exec(masked)) !== null) {
    var words = s[0].trim().split(/\s+/).filter(Boolean).length;
    if (words > SG_LENGTH.sentenceWords) {
      var lead = s[0].length - s[0].replace(/^\s+/, "").length;
      found.push({ start: s.index + lead, end: s.index + s[0].length, match: text.slice(s.index + lead, s.index + s[0].length).trim(),
        check: { rule: SG_LENGTH.rule, num: SG_LENGTH.num, title: SG_LENGTH.title,
          label: "Long sentence (" + words + " words)",
          tip: "Aim for under 15 to 20 words. Break it into shorter sentences." } });
    }
  }
  // Long paragraphs
  masked.split(/\n\s*\n/).forEach(function (p) {
    var n = (p.match(/[.!?](\s|$)/g) || []).length;
    if (n > SG_LENGTH.paragraphSentences) {
      var at = masked.indexOf(p);
      found.push({ start: at, end: at, match: "", paragraph: true,
        check: { rule: SG_LENGTH.rule, num: SG_LENGTH.num, title: SG_LENGTH.title,
          label: "Long paragraph (" + n + " sentences)",
          tip: "Keep paragraphs to one main idea and no more than 3 sentences." } });
    }
  });
  found.sort(function (a, b) { return a.start - b.start; });
  return found;
}

if (typeof module !== "undefined") { module.exports = { SG_CHECKS: SG_CHECKS, sgCheckText: sgCheckText }; }
