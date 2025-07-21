import { CSVImporter } from "csv-import-react";
import { useState } from "react";
import "./App.css";

function App() {
  const template = {
    columns: [
      {
        name: "First Name",
        key: "first_name",
        required: true,
        description: "The first name of the user",
        suggested_mappings: ["first", "mame"],
      },
      {
        name: "Last Name",
        suggested_mappings: ["last"],
      },
      {
        name: "Email",
        required: true,
        description: "The email of the user",
      },
      {
        name: "SKU Description",
        key: "sku_description",
        multiple: true,
        combiner: (values) => values.filter(v => v && v.trim()).join(" - "),
        description: "Combine multiple SKU-related columns",
        suggested_mappings: ["sku", "product", "item"],
      },
      {
        name: "Full Name",
        key: "full_name",
        multiple: true,
        description: "Combine name-related columns",
        suggested_mappings: ["name", "fullname"],
      },
    ],
  };
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="App">
      <button className="button" onClick={() => setIsOpen((prev) => !prev)}>
        Open
      </button>

      <CSVImporter
        isModal={true}
        modalIsOpen={isOpen}
        darkMode={true}
        template={template}
        modalOnCloseTriggered={() => setIsOpen(false)}
        modalCloseOnOutsideClick={true}
        onComplete={(data) => {
          console.log("Multi-column mapping results:", data);
          alert(`Import completed! ${data.num_rows} rows, ${data.num_columns} columns. Check console for details.`);
        }}
      />
    </div>
  );
}

export default App;
