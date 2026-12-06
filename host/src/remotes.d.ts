declare module "remote/Mfe1" {
  import { ComponentType } from "react";
 
  export type Mfe1Props = {
    name: string,
    onLog: (msg: string) => void
  }
 
  const Mfe1: ComponentType<Mfe1Props>;
  export default Mfe1;
}