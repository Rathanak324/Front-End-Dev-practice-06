import pnLogo from "./assets/pn-logo.png";
import { BatchHeader } from "./components/Header.jsx";
import { BatchScore } from "./components/Scores.jsx"
import { JAVA_RESULTS, HTML_RESULTS, PYTHON_RESULTS, ENGLISH_RESULTS} from './data.js';

function App() {
  return (
    <>
      <BatchHeader Logo={pnLogo} />

      <main className="scores-container">
      <BatchScore Course="Java" Course_data={JAVA_RESULTS}/>
      <BatchScore Course="HTML" Course_data={HTML_RESULTS}/>
      <BatchScore Course="Python" Course_data={PYTHON_RESULTS}/>
      <BatchScore Course="English" Course_data={ENGLISH_RESULTS}/>
      </main>

      {/* <main className="scores-container">
        <div class="scores">
          <h1>Fake Course</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>First name 1 </td>
                <td>Last name 1 </td>
                <td>55</td>
              </tr>
              <tr>
                <td>First name 2 </td>
                <td>Last name 2 </td>
                <td>45</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main> */}
    </>
  );
}

export default App;
