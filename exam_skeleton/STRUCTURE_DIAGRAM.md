# Project Structure Diagram

## File Hierarchy

```
exam_skeleton/
├── README.md              # Project overview & training context
├── DEBRIEF.md            # Full debrief guide & preparation pack
├── DEBRIEF_SHORT.md      # Condensed 2-min pitch version
├── config.ts             # Central configuration (URLs, timeouts, flags)
├── lib/
│   └── Browser.ts        # WebDriver wrapper (goto, find, waitVisible, quit)
├── pages/
│   ├── BasePage.ts       # Abstract base class (common actions & waits)
│   ├── HomePage.ts       # Home page actions (extends BasePage)
│   ├── LoginPage.ts      # Login form handling (extends BasePage)
│   └── SignupPage.ts     # Signup form handling (extends BasePage)
├── tests/
│   ├── register.test.ts  # Registration end-to-end scenario
│   └── login.test.ts     # Login scenario example
└── utils/
    └── assert.ts         # Simple assertion helpers
```

## Architecture Flow Diagram

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   config.ts     │    │   utils/         │    │   lib/          │
│                 │    │   assert.ts      │    │   Browser.ts    │
│ • baseUrl       │    │                  │    │                 │
│ • timeouts      │◄───┤ • assert()       │    │ • driver mgmt   │
│ • headless      │    │ • assertText()   │    │ • find()        │
│ • password      │    │                  │    │ • waitVisible() │
└─────────────────┘    └──────────────────┘    │ • quit()        │
                                               └─────────────────┘
                                                        ▲
                                                        │
                       ┌────────────────────────────────┴──────────────────────────────┐
                       │                                                               │
                ┌──────▼────────┐                                             ┌───────▼────────┐
                │ pages/        │                                             │ tests/         │
                │ BasePage.ts   │                                             │                │
                │               │                                             │ • Step logging │
                │ • click()     │◄────────────────────────────────────────────┤ • Data factory │
                │ • type()      │                                             │ • Assertions   │
                │ • waitVisible()│                                            │ • Cleanup      │
                │ • getText()   │                                             └────────────────┘
                │ • safeClick() │
                │ • waitUntil() │
                └───────┬───────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
   ┌────▼───────┐ ┌─────▼──────┐ ┌─────▼──────┐
   │HomePage.ts │ │LoginPage.ts│ │SignupPage.ts│
   │            │ │            │ │             │
   │• goToLogin()│ │• login()   │ │• enterName()│
   │            │ │• waitHeader│ │• enterEmail()│
   └────────────┘ └────────────┘ │• submit()   │
                                 └─────────────┘
```

## Data Flow Diagram

```
Test Execution Flow:
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   STEP 1    │───▶│   STEP 2    │───▶│   STEP 3    │───▶│   STEP N    │
│ Browser     │    │ Navigate    │    │ Page        │    │ Assertions  │
│ Init        │    │ & Wait      │    │ Actions     │    │ & Cleanup   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       ▼                   ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│BrowserWrapper│    │  HomePage   │    │ SignupPage  │    │ assert.ts   │
│• new Driver │    │• goToLogin()│    │• enterName()│    │• assert()   │
│• maximize() │    │• wait()     │    │• submit()   │    │• validate   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

## Inheritance Structure

```
                    ┌─────────────────┐
                    │   BasePage      │
                    │  (abstract)     │
                    │                 │
                    │ + browser       │
                    │ + click()       │
                    │ + type()        │
                    │ + waitVisible() │
                    │ + getText()     │
                    │ + safeClick()   │
                    │ + waitUntil()   │
                    └─────────┬───────┘
                              │
              ┌───────────────┼───────────────┐
              │               │               │
              ▼               ▼               ▼
    ┌─────────────────┐ ┌─────────────┐ ┌─────────────┐
    │   HomePage      │ │ LoginPage   │ │ SignupPage  │
    │                 │ │             │ │             │
    │ - loginLink     │ │ - emailInput│ │ - nameInput │
    │                 │ │ - pwdInput  │ │ - emailInput│
    │ + open()        │ │ - loginBtn  │ │ - signupBtn │
    │ + goToLogin()   │ │             │ │             │
    │                 │ │ + login()   │ │ + enterName()│
    └─────────────────┘ │ + waitHeader│ │ + enterEmail│
                        └─────────────┘ │ + submit()  │
                                        └─────────────┘
```

## Component Responsibilities

```
┌─────────────────────────────────────────────────────────────────────┐
│                         SEPARATION OF CONCERNS                      │
├─────────────────────────────────────────────────────────────────────┤
│ CONFIG LAYER                                                        │
│ • Environment variables    • Base URLs        • Timeout values      │
├─────────────────────────────────────────────────────────────────────┤
│ BROWSER LAYER                                                       │
│ • WebDriver management    • Element finding   • Wait strategies     │
├─────────────────────────────────────────────────────────────────────┤
│ PAGE OBJECT LAYER                                                   │
│ • UI element encapsulation • Business actions • Locator management  │
├─────────────────────────────────────────────────────────────────────┤
│ TEST LAYER                                                          │
│ • End-to-end scenarios    • Step orchestration • Data generation    │
├─────────────────────────────────────────────────────────────────────┤
│ UTILITY LAYER                                                       │
│ • Assertion helpers       • Common validations • Error handling     │
└─────────────────────────────────────────────────────────────────────┘
```

## Key Design Patterns Used

1. **Page Object Model (POM)**: Each page = one class with locators and actions
2. **Inheritance**: BasePage provides common functionality to reduce duplication
3. **Composition**: Tests compose page objects to create workflows
4. **Factory Pattern**: Unique email generation in tests
5. **Strategy Pattern**: Different wait strategies (visibility, custom conditions)
6. **Template Method**: BasePage defines common patterns, pages implement specifics

This structure ensures:

- ✅ **Maintainability**: Changes to UI only affect relevant page classes
- ✅ **Reusability**: BasePage methods work across all pages
- ✅ **Testability**: Clear separation between test logic and page interactions
- ✅ **Scalability**: Easy to add new pages following the same pattern
- ✅ **Debuggability**: Numbered steps and clear error messages
