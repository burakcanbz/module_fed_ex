import { lazy, Suspense } from "react";

const Mfe1 = lazy(
  () => import("remote/Mfe1")
);

function App() {

  const logMessage = (msg: string) => {
    alert(msg);
  }

  return (
    <div>
      <h1>Host Application</h1>

      <Suspense fallback={<p>Loading...</p>}>
        <Mfe1 name="burak" onLog={logMessage}/>
      </Suspense>
    </div>
  );
}

export default App;