
import Button from './Button'

type AppProps = {
  name: string,
  onLog: (msg: string) => void
}

function App({ name, onLog }: AppProps) {
  
  return (
    <>
    <h3>This is mfe</h3>
    <h4>Value came from {name} </h4>
     <Button/>
     <button onClick={() => onLog("hello from mfe")}>click me</button>
    </>
  )
}

export default App
