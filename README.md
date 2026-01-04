# Pokémon Explorer App

A React application for exploring Pokémon, built as a submission for the Front-end Challenge. The app allows users to view a paginated list of Pokémon and navigate to a detailed view of each character.

## 🚀 Features

- **Pagination:** Browse through the extensive library of Pokémon using server-side pagination (via PokéAPI).
- **Detailed View:** View individual Pokémon stats, abilities (distinguishing between hidden and normal), and high-quality official artwork.
- **UI/UX Polish:** Interactive cards with hover effects, numbered avatars, and smooth transitions.
- **Responsive Design:** Optimized for mobile, tablet, and desktop screens using Material UI grid system.
- **Error Handling:** Graceful handling of API errors (404, 500) with a user-friendly "Retry" mechanism.
- **Type Safety:** Fully typed with TypeScript for better code reliability.

## 🛠 Tech Stack & Justification

Per the challenge requirements, this project was bootstrapped with **Create React App** and uses **React** with **TypeScript**.

| Technology            | Reason for Choice                                                                                                                                                                                                                    |
| :-------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Material UI (MUI)** | Chosen to align with the company's existing stack. It provides a robust system for responsive layout (`Grid`, `Container`) and pre-styled components (`Card`, `Pagination`), speeding up development while ensuring a polished look. |
| **Axios**             | Used for HTTP requests. It offers automatic JSON transformation and better error handling syntax compared to the native `fetch` API.                                                                                                 |
| **React Router v6**   | The standard solution for client-side routing in React, managing navigation between the List and Detail views.                                                                                                                       |
| **PokéAPI**           | A free, open RESTful API used as the data source.                                                                                                                                                                                    |

## ⚙️ Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Maichonok/pokemon-explorer.git
    cd pokemon-explorer
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the application:**
    ```bash
    npm start
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📂 Project Structure

The project follows a feature-based structure to ensure scalability and readability:

```text
src/
├── components/    # Reusable UI components (ErrorView, etc.)
├── pages/         # Main page views
│   ├── PokemonList.tsx    # List logic + Pagination
│   └── PokemonDetail.tsx  # Details logic + Navigation
├── services/      # API calls and Axios configuration
│   └── api.ts
├── types/         # TypeScript interfaces and types
│   └── index.ts
├── App.tsx        # Route definitions
└── index.tsx      # Entry point
```
