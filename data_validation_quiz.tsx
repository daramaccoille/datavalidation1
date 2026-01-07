import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'presence' | 'length' | 'format' | 'type' | 'range';

interface Question {
  id: number;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correct: number;
  category: Category;
}

type Translation = {
  title: string;
  subtitle: string;
  yourScore: string;
  resetQuiz: string;
  submitAnswers: string;
  answerMore: string;
  moreQuestions: string;
  moreQuestionsPlural: string;
  presence: string;
  presenceDesc: string;
  length: string;
  lengthDesc: string;
  format: string;
  formatDesc: string;
  type: string;
  typeDesc: string;
  range: string;
  rangeDesc: string;
  showOptions: string;
  keyConcepts: string;
  conceptsTitle: string;
  concepts: {
    presence: string;
    length: string;
    format: string;
    type: string;
    range: string;
  };
};

const DataValidationQuiz = () => {
  const [language, setLanguage] = useState<Language>('en');

  const translations: Record<Language, Translation> = {
    en: {
      title: "Data Validation Quiz 🔍",
      subtitle: "Test your knowledge of presence, length, type, and format checks",
      yourScore: "Your Score",
      resetQuiz: "Reset Quiz",
      submitAnswers: "Submit Answers",
      answerMore: "Answer",
      moreQuestions: "more question",
      moreQuestionsPlural: "more questions",
      presence: "Presence",
      presenceDesc: "Required fields",
      length: "Length",
      lengthDesc: "Min/max characters",
      format: "Format",
      formatDesc: "Pattern matching",
      type: "Type",
      typeDesc: "Data type checking",
      range: "Range",
      rangeDesc: "Value boundaries",
      showOptions: "Show Options",
      keyConcepts: "Key Concepts (Cheat Sheet)",
      conceptsTitle: "Quick Reference",
      concepts: {
        presence: "Must not be empty",
        length: "Character count limits",
        format: "Follows specific pattern (RegEx)",
        type: "Correct data type (Integer, Boolean, etc.)",
        range: "Within min/max limits"
      }
    },
    ga: {
      title: "Tráth na gCeist ar Bhailíochtú Sonraí 🔍",
      subtitle: "Tástáil do chuid eolais ar sheiceálacha láithreachta, faid, cineál agus formáid",
      yourScore: "Do Scór",
      resetQuiz: "Athshocraigh an Tráth",
      submitAnswers: "Cuir Freagraí Isteach",
      answerMore: "Freagair",
      moreQuestions: "ceist eile",
      moreQuestionsPlural: "ceist eile",
      presence: "Láithreacht",
      presenceDesc: "Réimsí riachtanacha",
      length: "Fad",
      lengthDesc: "Íos/Uasmhéid carachtair",
      format: "Formáid",
      formatDesc: "Meaitseáil phatrún",
      type: "Cineál",
      typeDesc: "Seiceáil cineál sonraí",
      range: "Raon",
      rangeDesc: "Teorainneacha luacha",
      showOptions: "Taispeáin Roghanna",
      keyConcepts: "Príomhchoincheapa (Bileog Cheat)",
      conceptsTitle: "Tagairt Thapa",
      concepts: {
        presence: "Ní mór nach mbeadh sé folamh",
        length: "Teorainneacha líon carachtar",
        format: "Leanann patrún ar leith (RegEx)",
        type: "Cineál sonraí ceart (Slánuimhir, Boole, srl.)",
        range: "Laistigh de theorainneacha íos/uasmhéid"
      }
    }
  };

  const questions: Question[] = [
    {
      id: 1,
      question: {
        en: "What type of validation checks if a field contains any data?",
        ga: "Cén cineál bailíochtaithe a sheiceálann an bhfuil aon sonraí i réimse?"
      },
      options: {
        en: ["Length check", "Presence check", "Format check", "Type check"],
        ga: ["Seiceáil faid", "Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil cineáil"]
      },
      correct: 1,
      category: "presence"
    },
    {
      id: 2,
      question: {
        en: "Which validation ensures a password is at least 8 characters?",
        ga: "Cén bailíochtú a chinntíonn go bhfuil pasfhocal 8 gcarachtar ar a laghad?"
      },
      options: {
        en: ["Presence check", "Format check", "Length check", "Type check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil faid", "Seiceáil cineáil"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 3,
      question: {
        en: "What validates that an email address contains '@' and a domain?",
        ga: "Cad a bhailíonn go bhfuil '@' agus fearann i seoladh ríomhphoist?"
      },
      options: {
        en: ["Type check", "Format check", "Presence check", "Range check"],
        ga: ["Seiceáil cineáil", "Seiceáil formáide", "Seiceáil láithreachta", "Seiceáil raoin"]
      },
      correct: 1,
      category: "format"
    },
    {
      id: 4,
      question: {
        en: "Which validation confirms a field contains only numeric data?",
        ga: "Cén bailíochtú a dheimhníonn go bhfuil sonraí uimhriúla amháin i réimse?"
      },
      options: {
        en: ["Format check", "Length check", "Type check", "Presence check"],
        ga: ["Seiceáil formáide", "Seiceáil faid", "Seiceáil cineáil", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 5,
      question: {
        en: "A field that cannot be left empty requires which validation?",
        ga: "Cén bailíochtú a theastaíonn ó réimse nach féidir a fhágáil folamh?"
      },
      options: {
        en: ["Format check", "Presence check", "Type check", "Length check"],
        ga: ["Seiceáil formáide", "Seiceáil láithreachta", "Seiceáil cineáil", "Seiceáil faid"]
      },
      correct: 1,
      category: "presence"
    },
    {
      id: 6,
      question: {
        en: "What validates a phone number follows the pattern (XXX) XXX-XXXX?",
        ga: "Cad a bhailíonn go leanann uimhir ghutháin an patrún (XXX) XXX-XXXX?"
      },
      options: {
        en: ["Presence check", "Length check", "Format check", "Type check"],
        ga: ["Seiceáil láithreachta", "Seiceáil faid", "Seiceáil formáide", "Seiceáil cineáil"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 7,
      question: {
        en: "Which check ensures a username is between 3-20 characters?",
        ga: "Cén seiceáil a chinntíonn go bhfuil ainm úsáideora idir 3-20 carachtar?"
      },
      options: {
        en: ["Length check", "Format check", "Type check", "Presence check"],
        ga: ["Seiceáil faid", "Seiceáil formáide", "Seiceáil cineáil", "Seiceáil láithreachta"]
      },
      correct: 0,
      category: "length"
    },
    {
      id: 8,
      question: {
        en: "What validates that a date field contains an actual date value?",
        ga: "Cad a bhailíonn go bhfuil luach dáta iarbhír i réimse dáta?"
      },
      options: {
        en: ["Presence check", "Format check", "Type check", "Length check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil cineáil", "Seiceáil faid"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 9,
      question: {
        en: "A postal code matching a specific pattern requires what validation?",
        ga: "Cén bailíochtú a theastaíonn ó chód poist a mheaitseálann patrún ar leith?"
      },
      options: {
        en: ["Type check", "Length check", "Format check", "Presence check"],
        ga: ["Seiceáil cineáil", "Seiceáil faid", "Seiceáil formáide", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 10,
      question: {
        en: "Which validation ensures a boolean field is true or false?",
        ga: "Cén bailíochtú a chinntíonn go bhfuil réimse Boole fíor nó bréagach?"
      },
      options: {
        en: ["Format check", "Type check", "Presence check", "Length check"],
        ga: ["Seiceáil formáide", "Seiceáil cineáil", "Seiceáil láithreachta", "Seiceáil faid"]
      },
      correct: 1,
      category: "type"
    },
    {
      id: 11,
      question: {
        en: "What prevents users from submitting a blank required field?",
        ga: "Cad a chuireann cosc ar úsáideoirí réimse riachtanach bán a chur isteach?"
      },
      options: {
        en: ["Presence check", "Format check", "Length check", "Type check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil faid", "Seiceáil cineáil"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 12,
      question: {
        en: "A comment field limited to 500 characters uses which validation?",
        ga: "Cén bailíochtú a úsáideann réimse tráchta atá teoranta go 500 carachtar?"
      },
      options: {
        en: ["Type check", "Presence check", "Length check", "Format check"],
        ga: ["Seiceáil cineáil", "Seiceáil láithreachta", "Seiceáil faid", "Seiceáil formáide"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 13,
      question: {
        en: "What ensures a credit card number has the correct structure?",
        ga: "Cad a chinntíonn go bhfuil an struchtúr ceart ag uimhir chárta creidmheasa?"
      },
      options: {
        en: ["Type check", "Presence check", "Format check", "Length check"],
        ga: ["Seiceáil cineáil", "Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil faid"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 14,
      question: {
        en: "Which validation confirms an age field contains an integer?",
        ga: "Cén bailíochtú a dheimhníonn go bhfuil slánuimhir i réimse aoise?"
      },
      options: {
        en: ["Format check", "Length check", "Type check", "Presence check"],
        ga: ["Seiceáil formáide", "Seiceáil faid", "Seiceáil cineáil", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 15,
      question: {
        en: "A mandatory email field that must be filled requires what?",
        ga: "Cad a theastaíonn ó réimse ríomhphoist éigeantach nach mór a líonadh?"
      },
      options: {
        en: ["Presence check", "Type check", "Format check", "Length check"],
        ga: ["Seiceáil láithreachta", "Seiceáil cineáil", "Seiceáil formáide", "Seiceáil faid"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 16,
      question: {
        en: "What validates a URL starts with http:// or https://?",
        ga: "Cad a bhailíonn go dtosaíonn URL le http:// nó https://?"
      },
      options: {
        en: ["Type check", "Length check", "Format check", "Presence check"],
        ga: ["Seiceáil cineáil", "Seiceáil faid", "Seiceáil formáide", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 17,
      question: {
        en: "A description requiring at least 10 characters uses which check?",
        ga: "Cén seiceáil a úsáideann cur síos a éilíonn 10 gcarachtar ar a laghad?"
      },
      options: {
        en: ["Presence check", "Format check", "Length check", "Type check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil faid", "Seiceáil cineáil"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 18,
      question: {
        en: "Which validation ensures a price field contains a decimal number?",
        ga: "Cén bailíochtú a chinntíonn go bhfuil uimhir dheachúlach i réimse praghais?"
      },
      options: {
        en: ["Format check", "Type check", "Presence check", "Length check"],
        ga: ["Seiceáil formáide", "Seiceáil cineáil", "Seiceáil láithreachta", "Seiceáil faid"]
      },
      correct: 1,
      category: "type"
    },
    {
      id: 19,
      question: {
        en: "What checks that a Social Security Number follows XXX-XX-XXXX?",
        ga: "Cad a sheiceálann go leanann Uimhir Shlándála Sóisialta XXX-XX-XXXX?"
      },
      options: {
        en: ["Type check", "Presence check", "Format check", "Length check"],
        ga: ["Seiceáil cineáil", "Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil faid"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 20,
      question: {
        en: "A required checkbox for terms and conditions needs which validation?",
        ga: "Cén bailíochtú a theastaíonn ó bhosca seiceála riachtanach do théarmaí agus coinníollacha?"
      },
      options: {
        en: ["Presence check", "Format check", "Type check", "Length check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil cineáil", "Seiceáil faid"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 21,
      question: {
        en: "Which validation checks if a text field is not null or empty?",
        ga: "Cén bailíochtú a sheiceálann nach bhfuil réimse téacs neamhnitheach nó folamh?"
      },
      options: {
        en: ["Presence check", "Length check", "Format check", "Type check"],
        ga: ["Seiceáil láithreachta", "Seiceáil faid", "Seiceáil formáide", "Seiceáil cineáil"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 22,
      question: {
        en: "What ensures a product code is exactly 6 characters long?",
        ga: "Cad a chinntíonn go bhfuil cód táirge díreach 6 charachtar ar fad?"
      },
      options: {
        en: ["Type check", "Format check", "Length check", "Presence check"],
        ga: ["Seiceáil cineáil", "Seiceáil formáide", "Seiceáil faid", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 23,
      question: {
        en: "Which check validates that an IP address follows the correct pattern?",
        ga: "Cén seiceáil a bhailíonn go leanann seoladh IP an patrún ceart?"
      },
      options: {
        en: ["Presence check", "Type check", "Format check", "Length check"],
        ga: ["Seiceáil láithreachta", "Seiceáil cineáil", "Seiceáil formáide", "Seiceáil faid"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 24,
      question: {
        en: "What validates that a quantity field contains a whole number?",
        ga: "Cad a bhailíonn go bhfuil iomlán uimhir i réimse cainníochta?"
      },
      options: {
        en: ["Length check", "Format check", "Type check", "Presence check"],
        ga: ["Seiceáil faid", "Seiceáil formáide", "Seiceáil cineáil", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 25,
      question: {
        en: "A file upload field that must have a file selected needs what?",
        ga: "Cad a theastaíonn ó réimse uaslódála comhaid a gcaithfidh comhad a bheith roghnaithe?"
      },
      options: {
        en: ["Presence check", "Format check", "Type check", "Length check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil cineáil", "Seiceáil faid"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 26,
      question: {
        en: "Which validation checks that a title is between 5-100 characters?",
        ga: "Cén bailíochtú a sheiceálann go bhfuil teideal idir 5-100 carachtar?"
      },
      options: {
        en: ["Format check", "Presence check", "Length check", "Type check"],
        ga: ["Seiceáil formáide", "Seiceáil láithreachta", "Seiceáil faid", "Seiceáil cineáil"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 27,
      question: {
        en: "What ensures a hex color code follows the pattern #RRGGBB?",
        ga: "Cad a chinntíonn go leanann cód datha heics an patrún #RRGGBB?"
      },
      options: {
        en: ["Type check", "Length check", "Format check", "Presence check"],
        ga: ["Seiceáil cineáil", "Seiceáil faid", "Seiceáil formáide", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 28,
      question: {
        en: "Which check confirms a timestamp field contains a valid time value?",
        ga: "Cén seiceáil a dheimhníonn go bhfuil luach ama bailí i réimse stampa ama?"
      },
      options: {
        en: ["Presence check", "Length check", "Type check", "Format check"],
        ga: ["Seiceáil láithreachta", "Seiceáil faid", "Seiceáil cineáil", "Seiceáil formáide"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 29,
      question: {
        en: "A dropdown selection that cannot be left at default needs what?",
        ga: "Cad a theastaíonn ó roghnú anuas nach féidir a fhágáil ag réamhshocrú?"
      },
      options: {
        en: ["Presence check", "Type check", "Format check", "Length check"],
        ga: ["Seiceáil láithreachta", "Seiceáil cineáil", "Seiceáil formáide", "Seiceáil faid"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 30,
      question: {
        en: "What validates that a customer ID matches the format CUST-####?",
        ga: "Cad a bhailíonn go meaitseálann aitheantas custaiméara an fhormáid CUST-####?"
      },
      options: {
        en: ["Length check", "Type check", "Format check", "Presence check"],
        ga: ["Seiceáil faid", "Seiceáil cineáil", "Seiceáil formáide", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 31,
      question: {
        en: "Which validation ensures a biography doesn't exceed 2000 characters?",
        ga: "Cén bailíochtú a chinntíonn nach sáraíonn beathaisnéis 2000 carachtar?"
      },
      options: {
        en: ["Type check", "Format check", "Length check", "Presence check"],
        ga: ["Seiceáil cineáil", "Seiceáil formáide", "Seiceáil faid", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 32,
      question: {
        en: "What checks that a percentage field contains a number type?",
        ga: "Cad a sheiceálann go bhfuil cineál uimhreach i réimse céatadáin?"
      },
      options: {
        en: ["Format check", "Presence check", "Type check", "Length check"],
        ga: ["Seiceáil formáide", "Seiceáil láithreachta", "Seiceáil cineáil", "Seiceáil faid"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 33,
      question: {
        en: "A search query field that must contain text requires which validation?",
        ga: "Cén bailíochtú a theastaíonn ó réimse iarratais chuardaigh ina gcaithfidh téacs a bheith?"
      },
      options: {
        en: ["Presence check", "Length check", "Format check", "Type check"],
        ga: ["Seiceáil láithreachta", "Seiceáil faid", "Seiceáil formáide", "Seiceáil cineáil"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 34,
      question: {
        en: "Which check validates that a MAC address follows XX:XX:XX:XX:XX:XX?",
        ga: "Cén seiceáil a bhailíonn go leanann seoladh MAC XX:XX:XX:XX:XX:XX?"
      },
      options: {
        en: ["Type check", "Presence check", "Format check", "Length check"],
        ga: ["Seiceáil cineáil", "Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil faid"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 35,
      question: {
        en: "What ensures a tag is at least 2 characters but no more than 30?",
        ga: "Cad a chinntíonn go bhfuil clib 2 charachtar ar a laghad ach nach mó ná 30?"
      },
      options: {
        en: ["Presence check", "Type check", "Length check", "Format check"],
        ga: ["Seiceáil láithreachta", "Seiceáil cineáil", "Seiceáil faid", "Seiceáil formáide"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 36,
      question: {
        en: "Which validation confirms an array field contains list data?",
        ga: "Cén bailíochtú a dheimhníonn go bhfuil sonraí liosta i réimse eagar?"
      },
      options: {
        en: ["Length check", "Format check", "Type check", "Presence check"],
        ga: ["Seiceáil faid", "Seiceáil formáide", "Seiceáil cineáil", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 37,
      question: {
        en: "A radio button group requiring selection needs which validation?",
        ga: "Cén bailíochtú a theastaíonn ó ghrúpa cnaipí raidió a éilíonn roghnú?"
      },
      options: {
        en: ["Presence check", "Format check", "Type check", "Length check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil cineáil", "Seiceáil faid"]
      },
      correct: 0,
      category: "presence"
    },
    {
      id: 38,
      question: {
        en: "What validates that a license plate matches a regional pattern?",
        ga: "Cad a bhailíonn go meaitseálann plátaí ceadúnais patrún réigiúnach?"
      },
      options: {
        en: ["Type check", "Length check", "Format check", "Presence check"],
        ga: ["Seiceáil cineáil", "Seiceáil faid", "Seiceáil formáide", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "format"
    },
    {
      id: 39,
      question: {
        en: "Which check ensures an OTP code is exactly 6 digits?",
        ga: "Cén seiceáil a chinntíonn go bhfuil cód OTP díreach 6 dhigit?"
      },
      options: {
        en: ["Format check", "Type check", "Length check", "Presence check"],
        ga: ["Seiceáil formáide", "Seiceáil cineáil", "Seiceáil faid", "Seiceáil láithreachta"]
      },
      correct: 2,
      category: "length"
    },
    {
      id: 40,
      question: {
        en: "What confirms a JSON field contains valid object data?",
        ga: "Cad a dheimhníonn go bhfuil sonraí oibiachta bailí i réimse JSON?"
      },
      options: {
        en: ["Presence check", "Length check", "Type check", "Format check"],
        ga: ["Seiceáil láithreachta", "Seiceáil faid", "Seiceáil cineáil", "Seiceáil formáide"]
      },
      correct: 2,
      category: "type"
    },
    {
      id: 41,
      question: {
        en: "Which validation ensures an age value is between 18 and 65?",
        ga: "Cén bailíochtú a chinntíonn go bhfuil luach aoise idir 18 agus 65?"
      },
      options: {
        en: ["Type check", "Length check", "Range check", "Format check"],
        ga: ["Seiceáil cineáil", "Seiceáil faid", "Seiceáil raoin", "Seiceáil formáide"]
      },
      correct: 2,
      category: "range"
    },
    {
      id: 42,
      question: {
        en: "What validates that a product price is between $1 and $10,000?",
        ga: "Cad a bhailíonn go bhfuil praghas táirge idir $1 agus $10,000?"
      },
      options: {
        en: ["Format check", "Range check", "Type check", "Presence check"],
        ga: ["Seiceáil formáide", "Seiceáil raoin", "Seiceáil cineáil", "Seiceáil láithreachta"]
      },
      correct: 1,
      category: "range"
    },
    {
      id: 43,
      question: {
        en: "Which check ensures a temperature reading is between -50°C and 50°C?",
        ga: "Cén seiceáil a chinntíonn go bhfuil léamh teochta idir -50°C agus 50°C?"
      },
      options: {
        en: ["Presence check", "Length check", "Range check", "Format check"],
        ga: ["Seiceáil láithreachta", "Seiceáil faid", "Seiceáil raoin", "Seiceáil formáide"]
      },
      correct: 2,
      category: "range"
    },
    {
      id: 44,
      question: {
        en: "What validates a discount percentage is between 0% and 100%?",
        ga: "Cad a bhailíonn go bhfuil céatadán lascaine idir 0% agus 100%?"
      },
      options: {
        en: ["Type check", "Format check", "Range check", "Length check"],
        ga: ["Seiceáil cineáil", "Seiceáil formáide", "Seiceáil raoin", "Seiceáil faid"]
      },
      correct: 2,
      category: "range"
    },
    {
      id: 45,
      question: {
        en: "Which validation confirms a rating value is between 1 and 5 stars?",
        ga: "Cén bailíochtú a dheimhníonn go bhfuil luach rátála idir 1 agus 5 réalta?"
      },
      options: {
        en: ["Range check", "Type check", "Presence check", "Format check"],
        ga: ["Seiceáil raoin", "Seiceáil cineáil", "Seiceáil láithreachta", "Seiceáil formáide"]
      },
      correct: 0,
      category: "range"
    },
    {
      id: 46,
      question: {
        en: "What ensures a year of birth is between 1900 and the current year?",
        ga: "Cad a chinntíonn go bhfuil bliain bhreithe idir 1900 agus an bhliain reatha?"
      },
      options: {
        en: ["Format check", "Length check", "Range check", "Type check"],
        ga: ["Seiceáil formáide", "Seiceáil faid", "Seiceáil raoin", "Seiceáil cineáil"]
      },
      correct: 2,
      category: "range"
    },
    {
      id: 47,
      question: {
        en: "Which check validates that a quantity ordered is between 1 and 999?",
        ga: "Cén seiceáil a bhailíonn go bhfuil cainníocht ordaithe idir 1 agus 999?"
      },
      options: {
        en: ["Presence check", "Type check", "Range check", "Format check"],
        ga: ["Seiceáil láithreachta", "Seiceáil cineáil", "Seiceáil raoin", "Seiceáil formáide"]
      },
      correct: 2,
      category: "range"
    },
    {
      id: 48,
      question: {
        en: "What validates a test score is within 0 to 100 points?",
        ga: "Cad a bhailíonn go bhfuil scór tástála laistigh de 0 go 100 pointe?"
      },
      options: {
        en: ["Length check", "Range check", "Format check", "Presence check"],
        ga: ["Seiceáil faid", "Seiceáil raoin", "Seiceáil formáide", "Seiceáil láithreachta"]
      },
      correct: 1,
      category: "range"
    },
    {
      id: 49,
      question: {
        en: "Which validation ensures a booking date is between today and 1 year ahead?",
        ga: "Cén bailíochtú a chinntíonn go bhfuil dáta cur in áirithe idir inniu agus bliain amach romhainn?"
      },
      options: {
        en: ["Type check", "Range check", "Format check", "Length check"],
        ga: ["Seiceáil cineáil", "Seiceáil raoin", "Seiceáil formáide", "Seiceáil faid"]
      },
      correct: 1,
      category: "range"
    },
    {
      id: 50,
      question: {
        en: "What checks that a salary amount is within a reasonable range for the position?",
        ga: "Cad a sheiceálann go bhfuil méid tuarastail laistigh de raon réasúnach don phost?"
      },
      options: {
        en: ["Presence check", "Format check", "Range check", "Type check"],
        ga: ["Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil raoin", "Seiceáil cineáil"]
      },
      correct: 2,
      category: "range"
    }
  ];

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [showConcepts, setShowConcepts] = useState(true);

  const t = translations[language];

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers({ ...answers, [questionId]: optionIndex });
  };

  const handleSubmit = () => {
    let count = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        count++;
      }
    });
    setCorrectCount(count);
    setScore(Math.round((count / questions.length) * 100));
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setCorrectCount(0);
    setRevealed(new Set());
    setShowConcepts(true);
  };

  const toggleReveal = (id: number) => {
    const newRevealed = new Set(revealed);
    if (newRevealed.has(id)) {
      newRevealed.delete(id);
    } else {
      newRevealed.add(id);
    }
    setRevealed(newRevealed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {t.title}
              </h1>
              <p className="text-gray-600 mb-6">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-6 mb-6">
            <button
              onClick={() => setShowConcepts(!showConcepts)}
              className="flex items-center justify-between w-full text-left"
            >
              <h2 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                <span className="text-2xl">🧠</span>
                {t.keyConcepts}
              </h2>
              {showConcepts ? <ChevronUp className="text-indigo-600" /> : <ChevronDown className="text-indigo-600" />}
            </button>

            {showConcepts && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {(Object.entries(t.concepts) as [string, string][]).map(([key, desc]) => (
                  <div key={key} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-indigo-400">
                    <div className="font-bold text-gray-700 capitalize">
                      {t[key as keyof typeof t.concepts] || key}
                    </div>
                    <div className="text-sm text-gray-600">{desc}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Validation Categories:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {t.presence}
                </span>
                <span className="text-sm text-gray-600">{t.presenceDesc}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  {t.length}
                </span>
                <span className="text-sm text-gray-600">{t.lengthDesc}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  {t.format}
                </span>
                <span className="text-sm text-gray-600">{t.formatDesc}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                  {t.type}
                </span>
                <span className="text-sm text-gray-600">{t.typeDesc}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                  {t.range}
                </span>
                <span className="text-sm text-gray-600">{t.rangeDesc}</span>
              </div>
            </div>
          </div>
        </div>

        {submitted && (
          <div className={`p-4 rounded-lg mb-4 ${score >= 70 ? 'bg-green-100 border-2 border-green-300' : 'bg-yellow-100 border-2 border-yellow-300'}`}>
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">
                {t.yourScore}: {score}% ({correctCount}/{questions.length})
              </span>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RotateCcw size={18} />
                {t.resetQuiz}
              </button>
            </div>
          </div>
        )}

        {questions.map((q, index) => {
          const isAnswered = answers[q.id] !== undefined;
          const isCorrect = isAnswered && answers[q.id] === q.correct;
          const isIncorrect = submitted && (!isAnswered || answers[q.id] !== q.correct);

          return (
            <div key={q.id} className={`rounded-lg p-6 mb-6 ${submitted && isIncorrect ? 'bg-red-50 border-2 border-red-200' : 'bg-gray-50'}`}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  {submitted && isCorrect && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {submitted && isIncorrect && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <button
                  onClick={() => setLanguage(language === 'en' ? 'ga' : 'en')}
                  className="px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold"
                >
                  {language === 'en' ? 'GA' : 'EN'}
                </button>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {index + 1}. {q.question[language]}
              </h3>
              <div className="space-y-2">
                {!submitted && !revealed.has(q.id) ? (
                  <button
                    onClick={() => toggleReveal(q.id)}
                    className="w-full py-8 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex flex-col items-center gap-2 group"
                  >
                    <Eye className="w-8 h-8 group-hover:scale-110 transition-transform" />
                    <span className="font-semibold">{t.showOptions}</span>
                  </button>
                ) : (
                  <div className="animate-fadeIn">
                    {q.options[language].map((option, optionIndex) => (
                      <label key={optionIndex} className={`flex items-center gap-3 p-3 rounded-lg ${!submitted ? 'hover:bg-white cursor-pointer' : 'cursor-not-allowed'}`}>
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          checked={answers[q.id] === optionIndex}
                          onChange={() => !submitted && handleAnswer(q.id, optionIndex)}
                          disabled={submitted}
                          className="w-4 h-4 text-indigo-600"
                        />
                        <span className="text-gray-700">{option}</span>
                        {submitted && answers[q.id] === optionIndex && (
                          <div className="ml-auto">
                            {answers[q.id] === q.correct ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-600" />
                            )}
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div className="text-center mt-6">
          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length === 0}
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold"
          >
            {t.submitAnswers}
          </button>
        </div>

        {submitted && (
          <div className="text-center mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-800">
              {t.yourScore}: {score}%
            </div>
            <div className="text-sm text-gray-600 mt-1">
              ({correctCount} out of {questions.length} questions answered correctly)
            </div>
          </div>
        )}
      </div>
    </div>

  );
};

export default DataValidationQuiz;