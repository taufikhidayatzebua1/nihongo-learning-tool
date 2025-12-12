# 📚 Nihongo Vocabulary Viewer

A web-based Japanese language learning tool for viewing and studying vocabulary from Excel files. This application allows you to upload Excel files containing Japanese vocabulary (kanji, hiragana, katakana) and provides an interactive interface for learning and practice.

## ✨ Features

- 📊 **Excel File Upload**: Upload Excel files (.xlsx, .xls) with Japanese vocabulary data
- 🔍 **Dual Search**: Two independent search fields for flexible filtering
- 📄 **Pagination**: Customizable rows per page with easy navigation
- 🎲 **Shuffle Mode**: Randomize data for varied practice sessions
- 🌓 **Dark/Light Theme**: Toggle between light and dark modes
- 💾 **LocalStorage**: Automatically saves data for offline access
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🔤 **Font Size Control**: Adjustable font size for better readability
- 👁️ **Column Visibility**: Show/hide specific columns
- 🎯 **Detail Modals**: Click on rows to view detailed information

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation required!

### Usage

1. **Clone or download** this repository
2. **Open** `index.html` in your web browser
3. **Prepare your Excel file** with the following column structure:
   - Kanji (漢字)
   - Hiragana (ひらがな)
   - Katakana (カタカナ)
   - Indonesian/English translation
   - Other relevant columns

4. **Upload** your Excel file using one of the two file input buttons
5. **Start learning!** Use the search, pagination, and shuffle features

## 📋 Excel File Format

Your Excel file should have headers in the first row. Example structure:

| kanji | hiragana | katakana | indonesian | english | ... |
|-------|----------|----------|------------|---------|-----|
| 日本語 | にほんご | - | Bahasa Jepang | Japanese | ... |
| 勉強 | べんきょう | - | Belajar | Study | ... |

**Note**: Use `||` as a separator for multiple meanings in a cell (it will be converted to line breaks).

## 🎮 Controls

- **Read Data / Read Data 2**: Upload Excel files (supports 2 files simultaneously)
- **Shuffle Data**: Randomize the order of vocabulary entries
- **Tab**: Toggle visibility of column filter buttons
- **Teks**: Toggle inline text display mode
- **Search 1 & Search 2**: Filter vocabulary with independent search criteria
- **Rows per page**: Customize the number of entries displayed per page
- **Font Size**: Adjust text size (in pixels)
- **Go to page**: Jump directly to a specific page
- **Delete Data / Delete Data 2**: Clear stored data from localStorage
- **Theme Toggle**: Switch between light and dark modes

## 🛠️ Technical Details

### Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling with light/dark theme support
- **Vanilla JavaScript**: Core functionality
- **XLSX.js**: Excel file parsing ([SheetJS](https://github.com/SheetJS/sheetjs))
- **LocalStorage API**: Data persistence

### File Structure

```
.
├── index.html          # Main HTML file
├── script.js          # Application logic
├── styles.css         # Styling and themes
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

### Key Features Implementation

- **Data Persistence**: Uses `localStorage` to save uploaded Excel data
- **Dynamic Column Generation**: Automatically creates columns based on Excel headers
- **Responsive Pagination**: Calculates pages based on data size and user preferences
- **Smart Search**: Filters across all columns with two independent search inputs
- **Theme Switching**: CSS variables for easy theme toggling

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 📝 Future Enhancements

- [ ] Quiz mode with SRS (Spaced Repetition System)
- [ ] Export filtered/searched data
- [ ] Multiple file format support (CSV, JSON)
- [ ] Audio pronunciation support
- [ ] Study progress tracking
- [ ] Mobile app version

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Taufik**  
タウフィクさんは日本語を勉強しています (Taufik is studying Japanese)

## 🙏 Acknowledgments

- [SheetJS](https://github.com/SheetJS/sheetjs) for the excellent XLSX library
- Japanese language learning community
- All contributors and users

---

**頑張ってください！** (Good luck with your studies!)
