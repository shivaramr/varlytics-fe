import Varlytics2Main from "./components/Varlytics2Main";
import { Varlytics2Provider } from "@/contexts/varlytics2/varlytics2Provider";

const Varlytics2 = () => {
  return (
    <Varlytics2Provider>
      <Varlytics2Main />
    </Varlytics2Provider>
  );
};

export default Varlytics2;
