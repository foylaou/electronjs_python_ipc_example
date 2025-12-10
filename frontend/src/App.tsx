import SimpleIpcExample from "./components/SimpleIpcExample.tsx";
// import TitleBar from "./components/TitleBar.tsx"; // Removed TitleBar

function App() {
  return (
    <div className="h-screen flex flex-col bg-[#36393f]">
      {/* <TitleBar /> */} {/* Removed TitleBar usage */}
      <div className="flex-1 pt-0 overflow-auto"> {/* Changed pt-12 to pt-0 */}
        <SimpleIpcExample />
      </div>
    </div>
  )
}

export default App