# Quiz Template System Guide

This guide explains how to create new quizzes using the template system.

## Quick Start

1. **Copy an existing quiz file** (e.g., `data_validation_quiz.tsx`)
2. **Rename it** to match your topic (e.g., `database_concepts_quiz.tsx`)
3. **Follow the steps below** to customize it
4. **Add it to App.tsx** to make it accessible

## Step-by-Step Guide

### Step 1: Define Your Categories

Choose 3-5 categories for your quiz topic. Each category should have 10 questions.

```typescript
type YourCategory = 'category1' | 'category2' | 'category3' | 'category4';
```

**Examples:**
- Data Validation: `'presence' | 'length' | 'format' | 'type' | 'range'`
- Network Technologies: `'topologies' | 'acronyms' | 'technologies' | 'resources'`
- Database Concepts: `'normalization' | 'queries' | 'relationships' | 'transactions'`

### Step 2: Create Translation Interface

Extend the base translation with your category names and descriptions:

```typescript
type Translation = {
  title: string;
  subtitle: string;
  yourScore: string;
  resetQuiz: string;
  submitAnswers: string;
  answerMore: string;
  moreQuestions: string;
  moreQuestionsPlural: string;

  // Add your categories
  category1: string;
  category1Desc: string;
  category2: string;
  category2Desc: string;
  // ... etc

  // Active Recall & Study Context
  showOptions: string;
  keyConcepts: string;
  conceptsTitle: string;
  concepts: {
    category1: string;
    category2: string;
    // ... etc
  };
};
```

### Step 3: Add Translations

Create English and Irish translations:

```typescript
const translations: Record<Language, Translation> = {
  en: {
    title: "Your Quiz Title",
    subtitle: "Brief description of your quiz",
    yourScore: "Your Score",
    resetQuiz: "Reset Quiz",
    submitAnswers: "Submit Answers",
    answerMore: "Answer",
    moreQuestions: "more question",
    moreQuestionsPlural: "more questions",

    category1: "Category Name",
    category1Desc: "Short description",
    // ... etc
  },
  ga: {
    title: "Teideal do Thráth",
    subtitle: "Cur síos gairid ar do thráth",
    yourScore: "Do Scór",
    resetQuiz: "Athshocraigh an Tráth",
    submitAnswers: "Cuir Freagraí Isteach",
    answerMore: "Freagair",
    moreQuestions: "ceist eile",
    moreQuestionsPlural: "ceist eile",

    category1: "Ainm Catagóire",
    category1Desc: "Cur síos gairid",
    // ... etc
  }
};
```

### Step 4: Create Questions

Create 10 questions per category (40 total for 4 categories):

```typescript
const questions: Question[] = [
  {
    id: 1,
    question: {
      en: "Your question in English?",
      ga: "Do cheist i nGaeilge?"
    },
    options: {
      en: ["Option A", "Option B", "Option C", "Option D"],
      ga: ["Rogha A", "Rogha B", "Rogha C", "Rogha D"]
    },
    correct: 0, // Index of correct answer (0-3)
    category: "category1"
  },
  // ... add more questions
];
```

### Step 5: Define Category Colors

Choose color schemes for each category:

```typescript
// In the JSX where categories are displayed
<div className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
  {t.category1}
</div>
```

**Available color schemes:**
- Blue: `bg-blue-100 text-blue-800`
- Green: `bg-green-100 text-green-800`
- Purple: `bg-purple-100 text-purple-800`
- Orange: `bg-orange-100 text-orange-800`
- Red: `bg-red-100 text-red-800`
- Yellow: `bg-yellow-100 text-yellow-800`
- Pink: `bg-pink-100 text-pink-800`
- Indigo: `bg-indigo-100 text-indigo-800`
- Teal: `bg-teal-100 text-teal-800`
- Cyan: `bg-cyan-100 text-cyan-800`

### Step 6: Add Category Descriptions (Optional)

For quizzes with images/descriptions per category, add this before the questions:

```typescript
{/* Category Descriptions Section */}
<div className="mb-6 space-y-4">
  {/* Category 1 */}
  <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
        {/* Icon or image placeholder */}
        <span className="text-3xl">📊</span>
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">
          {t.category1}
        </h3>
        <p className="text-sm text-gray-600">
          {t.category1Desc}
        </p>
      </div>
    </div>
  </div>
  {/* Repeat for other categories */}
</div>
```

### Step 7: Add Active Recall & Key Concepts

To support formative learning, add the "Key Concepts" section and "Active Recall" state:

1. **Update State**:
```typescript
const [revealed, setRevealed] = useState<Set<number>>(new Set());
const [showConcepts, setShowConcepts] = useState(true);
```

2. **Add Toggle Function**:
```typescript
const toggleReveal = (id: number) => {
  const newRevealed = new Set(revealed);
  if (newRevealed.has(id)) newRevealed.delete(id);
  else newRevealed.add(id);
  setRevealed(newRevealed);
};
```

3. **Update Reset**:
```typescript
const handleReset = () => {
  // ... existing reset logic
  setRevealed(new Set());
  setShowConcepts(true);
};
```

4. **Render Key Concepts**:
Add the collapsible cheat sheet at the top of the quiz.

5. **Render Active Recall Options**:
Wrap the options mapping in a condition checking `!submitted && !revealed.has(q.id)`. Show a "Show Options" button if true.

### Step 8: Add to App Component

Update `src/App.tsx` to include your new quiz:

```typescript
import YourNewQuiz from '../your_new_quiz.tsx';

// Add to quizzes array
const quizzes: QuizOption[] = [
  // ... existing quizzes
  {
    id: 'your-quiz-id',
    title: 'Your Quiz Title',
    titleGa: 'Teideal do Thráth',
    description: 'Brief description',
    descriptionGa: 'Cur síos gairid',
    icon: <YourIcon className="w-12 h-12" />,
    component: YourNewQuiz
  }
];
```

## File Structure

```
datavalidation/
├── src/
│   ├── App.tsx                    # Quiz selection screen
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
├── data_validation_quiz.tsx       # Example quiz 1
├── network_technologies_quiz.tsx  # Example quiz 2
├── quiz-template.ts               # Type definitions and utilities
├── QUIZ-TEMPLATE-GUIDE.md        # This file
└── package.json
```

## Best Practices

### Question Writing
1. **Clear and concise** - Questions should be easy to understand
2. **Single correct answer** - Avoid ambiguous questions
3. **Balanced difficulty** - Mix easy, medium, and hard questions
4. **Varied phrasing** - Use "What", "Which", "How" to vary question style

### Translation Tips
1. **Use a professional translator** for Irish content when possible
2. **Keep phrases short** for better mobile display
3. **Test both languages** to ensure proper rendering
4. **Maintain consistent terminology** across questions

### Category Design
1. **Logical grouping** - Categories should be distinct topics
2. **10 questions each** - Balanced coverage of all categories
3. **Color coding** - Use distinct colors for each category
4. **Descriptive names** - Category names should be clear and specific

### UI/UX Guidelines
1. **Keep the existing quiz flow** - Familiar interface for users
2. **Maintain feedback behavior** - Only show answers after submission
3. **Test on mobile** - Ensure responsive design works
4. **Add category descriptions** - Help users understand what they're learning

## Testing Your Quiz

1. **Run the dev server**: `npm run dev`
2. **Test all questions** in both languages
3. **Verify correct answers** are properly marked
4. **Check category badges** display correctly
5. **Test on mobile** screen sizes
6. **Verify score calculation** is accurate

## Troubleshooting

### Quiz doesn't appear in selection
- Check that you imported it in `App.tsx`
- Verify the component is exported as default
- Make sure the quiz ID is unique

### Translation not showing
- Verify both 'en' and 'ga' keys exist in translations
- Check language toggle button is working
- Ensure question/option arrays have both languages

### Styling issues
- Import Tailwind classes are available (check `index.css`)
- Verify Lucide React icons are installed
- Check className strings for typos

### TypeScript errors
- Ensure Category type matches your categories
- Verify Question interface is properly typed
- Check all required translation keys are defined

## Getting Help

- Reference existing quizzes as examples
- Check `quiz-template.ts` for type definitions
- Review this guide for step-by-step instructions
- Test incrementally as you build

## Example Template

See `quiz-template.ts` for a complete example with:
- Type definitions
- Translation structure
- Question format
- Category configuration
- Utility functions

Happy quiz building! 🎓
