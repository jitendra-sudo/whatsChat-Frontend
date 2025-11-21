# 🚀 Chat Input System with Smart Tagging (@ / #)

A modern chat input component built using **React**, **Redux Toolkit**, **Framer Motion**, and **TailwindCSS**.  
Supports dynamic tagging, real-time suggestions, message storage, and a professional two-panel layout.

---

## ✨ Features

### 🔹 Smart Trigger Detection
- Type `@` or `#` to open real-time suggestions  
- Requires at least **1 character** after trigger  
- **No spaces allowed** while typing a tag  

### 🔹 Dynamic Suggestions
- Suggestions fetched from Redux state or backend  
- Dynamically expandable (add new suggestions)  
- Filtered in real-time as the user types  

### 🔹 Tag Chips
- Tags appear above the input  
- Each tag has a remove button (×)  
- Removing a tag removes it from all messages  

### 🔹 Message System
- Messages saved in `sessionStorage`
- Messages contain text + selected tags
- Clean scrollable left-panel chat UI

### 🔹 UI / UX
- TailwindCSS for layout & design  
- Framer Motion animations  
- Clean two-column UI  
---



