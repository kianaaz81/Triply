# Triply ✈️

A modern and elegant travel planning application built with React, TypeScript, and Material UI.

Triply helps travelers discover destinations, organize their trips, manage travel budgets, and keep track of their favorite places — all in one place.

## ✨ Features

- **Dashboard** – Get an overview of your travel plans and upcoming adventures.
- **Discover Destinations** – Explore destinations around the world and find inspiration for your next trip.
- **My Trips** – Create, edit, manage, and track your travel plans.
- **Saved Places** – Keep your favorite destinations in one collection.
- **Budget Management** – Track expenses, organize spending by category, and monitor trip budgets.
- **Settings** – Customize your profile, currency, language, date format, and notification preferences.
- **Responsive UI** – Enjoy a consistent experience across desktop and mobile devices.
- **Persistent Storage** – Keep trips, saved places, expenses, and preferences using browser local storage.

## 🛠️ Tech Stack

- React 19
- TypeScript
- Vite
- Material UI (MUI)
- React Router
- React Context API
- date-fns
- date-fns-jalali
- Local Storage

## 📁 Project Structure

```text
src/
├── app/
├── assets/
├── components/
│   ├── common/
│   └── layout/
├── features/
│   ├── budget/
│   ├── discover/
│   ├── saved-places/
│   ├── setting/
│   ├── trips/
│   └── dashboard/
├── hooks/
├── data/
├── theme/
├── types/
└── utils/
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22+
- Yarn 1.x

### Installation

1. Clone the repository:

```bash
git clone https://github.com/kianaaz81/Triply.git
```

2. Navigate to the project directory:

```bash
cd Triply
```

3. Install dependencies:

```bash
yarn install
```

4. Start the development server:

```bash
yarn dev
```

5. Open the local URL shown in your terminal.

### Production Build

To create an optimized production build:

```bash
yarn build
```

To preview the production build locally:

```bash
yarn preview
```

## 💾 Data Storage

Triply currently uses mock destination data and browser Local Storage to manage user-generated content.

No backend service or external database is required to run the application.

## 🌱 Future Improvements

- Backend integration and authentication
- Real-time destination data
- Interactive maps and travel recommendations
- Advanced analytics and budget insights
- Collaborative trip planning

## 👩‍💻 Author

**Kiana**

GitHub: [@kianaaz81](https://github.com/kianaaz81)

---

Made with ❤️ and a passion for travel.
