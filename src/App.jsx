// import React, { useState } from "react";

// // Goal: Auth form → success page with header (Welcome NAME + EMAIL),
// // a Card showing the user's name with a "View" button → opens a Modal showing NAME & EMAIL.
// // *** Implemented with PROPS DRILLING (no context) ***

// export default function App() {
//   const [user, setUser] = useState(null); // { name, email }
//   const [view, setView] = useState("login"); // 'login' | 'home'

//   const handleLogin = ({ name, email }) => {
//     const n = name.trim();
//     const e = email.trim();
//     if (!n || !e) return;
//     setUser({ name: n, email: e });
//     setView("home");
//   };

//   return (
//     <Surface>
//       {view === "login" ? (
//         <AuthForm onLogin={handleLogin} />
//       ) : (
//         // PROPS get drilled through the tree
//         <HomePage user={user} />
//       )}
//     </Surface>
//   );
// }

// /********************
//  * Login (Top State) *
//  ********************/
// function AuthForm({ onLogin }) {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");

//   const submit = (e) => {
//     e.preventDefault();
//     if (!name.trim() || !email.trim()) {
//       setError("Please enter both name and email.");
//       return;
//     }
//     setError("");
//     onLogin({ name, email });
//   };

//   return (
//     <div className="max-w-md mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Sign in</h1>
//       <form onSubmit={submit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium mb-1">Name</label>
//           <input
//             className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2"
//             placeholder="Ada Lovelace"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1">Email</label>
//           <input
//             type="email"
//             className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2"
//             placeholder="ada@example.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>
//         {error && <p className="text-sm text-red-600">{error}</p>}
//         <button
//           type="submit"
//           className="w-full rounded-xl bg-blue-600 text-white py-2 font-semibold hover:bg-blue-700"
//         >
//           Continue
//         </button>
//       </form>
//     </div>
//   );
// }

// /************************
//  * Post-login Home Page *
//  ************************/
// function HomePage({ user }) {
//   // Local UI state lives here to control the modal, but user data still comes from above
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <AppShell user={user}>
//       {/* AppShell doesn't use the modal but passes callbacks/data further down */}
//       <MainArea user={user} onOpenModal={() => setIsOpen(true)} />
//       <UserModal open={isOpen} onClose={() => setIsOpen(false)} user={user} />
//     </AppShell>
//   );
// }

// /************************
//  * Layout & Composition  *
//  ************************/
// function AppShell({ user, children }) {
//   return (
//     <div className="space-y-6">
//       <HeaderBar user={user} />
//       {children}
//     </div>
//   );
// }

// function HeaderBar({ user }) {
//   return (
//     <header className="rounded-2xl border bg-white p-4 flex items-center justify-between">
//       <div>
//         <h2 className="text-lg font-semibold">Welcome, {user.name}</h2>
//         <p className="text-sm text-gray-600">{user.email}</p>
//       </div>
//       <div className="text-xs text-gray-500">(Header receives user via props)</div>
//     </header>
//   );
// }

// function MainArea({ user, onOpenModal }) {
//   return (
//     <section className="grid gap-4 sm:grid-cols-2">
//       <ProfileCard user={user} onOpenModal={onOpenModal} />
//       <PlaceholderCard />
//     </section>
//   );
// }

// function ProfileCard({ user, onOpenModal }) {
//   return (
//     <div className="rounded-2xl border bg-white p-5 shadow-sm">
//       <div className="font-semibold">Profile</div>
//       <div className="text-sm text-gray-600">User summary card</div>
//       <div className="mt-3 rounded-xl border p-3">
//         <div className="text-sm text-gray-500">Name</div>
//         <div className="font-medium">{user.name}</div>
//       </div>
//       <button
//         onClick={onOpenModal}
//         className="mt-4 rounded-xl border px-4 py-2 text-sm hover:shadow"
//       >
//         View…
//       </button>
//       <div className="mt-2 text-xs text-gray-500">(Card receives user & opens modal via props)</div>
//     </div>
//   );
// }

// function PlaceholderCard() {
//   return (
//     <div className="rounded-2xl border bg-white p-5 shadow-sm text-sm text-gray-600">
//       Another card (non-functional in this demo)
//     </div>
//   );
// }

// /****************
//  * Modal (Drill) *
//  ****************/
// function UserModal({ open, onClose, user }) {
//   if (!open) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center">
//       <div className="absolute inset-0 bg-black/40" onClick={onClose} />
//       <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
//         <div className="mb-3 flex items-center justify-between">
//           <h3 className="text-lg font-semibold">User Details</h3>
//           <button
//             onClick={onClose}
//             className="rounded-lg border px-3 py-1.5 text-sm hover:shadow"
//           >
//             Close
//           </button>
//         </div>
//         <div className="space-y-3">
//           <Field label="Name">{user.name}</Field>
//           <Field label="Email">{user.email}</Field>
//         </div>
//         <div className="mt-3 text-xs text-gray-500">(Modal receives user via props)</div>
//       </div>
//     </div>
//   );
// }

// function Field({ label, children }) {
//   return (
//     <div className="rounded-xl border p-3">
//       <div className="text-xs uppercase tracking-wide text-gray-500">{label}</div>
//       <div className="font-medium">{children}</div>
//     </div>
//   );
// }

// /****************
//  * Frame / Shell *
//  ****************/
// function Surface({ children }) {
//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-900 p-6">
//       <div className="max-w-3xl mx-auto space-y-6">
//         {children}
//       </div>
//     </div>
//   );
// }



import React from 'react'
import ComponentA from './components/componentA'

const App = () => {
  return (
    <div>
      <ComponentA />
    </div>
  )
}

export default App