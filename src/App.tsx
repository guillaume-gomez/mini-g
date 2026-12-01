import { useState } from "react";
import {
  Screen,
  PageBuilder,
  StatusRow,
  Menu,
  InputField,
  Title,
  FunctionKeys,
  Mosaic
} from 'videotex-ui';
import 'videotex-ui/styles.css';

// static page. The background of the app
const page = new PageBuilder()
  .moveTo(3, 2).print('HELLO', { fg: 'blue', size: 'double-size' })
  .moveTo(5, 2).print('Type your choice then ')
  .print(' Send ', { inverse: true })
  .build();

function App() {
  const [choice, setChoice] = useState<string>("2");
  const [debug, _setDebug] = useState<boolean>(true);
  const open = true;
  const message = "Bonjour que voulez vous"

  return (
    <>
      <Screen
        page={page}
        crt
        aria-label="Home"
      >
        {/* the content of the page, the dynamic stuff */}
        <StatusRow left="MY SERVICE" message={message} right="toto" />
          <Title row={3} col={2} bg="blue">WELCOME</Title>
          <Menu row={18} col={2} items={['Computer', 'Music', "Photo", "Hacking"]} onSelect={open} />
          <InputField
            row={23}
            col={15}
            size={1}
            type="digits"
            label="Your choice"
            value={choice}
            onChange={setChoice}
            autoFocus
          />
      </Screen>
      {debug && 
        <FunctionKeys 
          shortcuts
          onIndex={() => location.assign('/')}
          onBack={() => history.back()}
        />
      }
    </>
  );
};

export default App
