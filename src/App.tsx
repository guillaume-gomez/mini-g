import { Screen, PageBuilder } from 'videotex-ui';
import 'videotex-ui/styles.css';

const page = new PageBuilder()
  .moveTo(3, 2).print('HELLO', { fg: 'yellow', size: 'double-size' })
  .moveTo(5, 2).print('Type your choice then ')
  .print(' Send ', { inverse: true })
  .build();

function App() {
  
  return (
    <Screen page={page} crt baud={1200} aria-label="Home" />
  )
}

export default App
