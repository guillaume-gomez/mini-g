import { useState } from "react";
import {
  Screen,
  PageBuilder,
  StatusRow,
  Menu,
  InputField,
  Title,
  FunctionKeys,
  Divider,
  KeyHint,
  ProgressBar,
  Mosaic,
  BigText,
  Table
} from 'videotex-ui';
import 'videotex-ui/styles.css';

// static page. The background of the app
const page = new PageBuilder()
  .fill(1, 0, 3, 40, { bg: 'yellow' })
  //.moveTo(3, 2).print('HELLO', { fg: 'blue', size: 'double-size' })
  .moveTo(18, 2)
  .print('Type your choice then ')
  .print(' Send ', { inverse: true })
  .build();

function TestScreen() {
  const [choice, setChoice] = useState<string>("2");
  const [debug, _setDebug] = useState<boolean>(false);
  const progressValue = 32;
  const message = "the best one";

  function next() {
    console.log("next clicked");
  }

  return (
    <Screen
      page={page}
      crt
      blink
      aria-label="Home"
    >
      {/* the content of the page, the dynamic stuff */}
      <StatusRow left="MY SERVICE" message={message} right=">" />
        <Divider row={1} />
        <Title row={3} col={11} bg="blue">WELCOME</Title>*/}
        <Divider row={4} />

        <BigText level={4} row={5} col={2} bg="red" text="">NEWS</BigText>
        <Table
          row={7} col={2} leader="."
          caption="Trains"
          columns={[
            { header: 'Train', width: 20 },
            { header: 'Time', width: 5, align: 'right', fg: 'yellow' }
          ]}
          rows={[['Lyon', '08:15'], ['Lille', '09:02']]}
        />

        <Menu row={12} col={2} items={['Computer', 'Music', "Photo", "Hacking"]} onSelect={(index) => setChoice(String(index + 1))} />


        <InputField
          row={20}
          col={15}
          size={1}
          type="digits"
          label="Your choice"
          value={choice}
          onChange={setChoice}
          autoFocus
        />
        <ProgressBar row={16} col={2} width={30} label="Sending" value={progressValue} showValue />
        <Divider row={22} />
        <KeyHint name="next" row={23} col={2} onPress={next}>next page</KeyHint>
    </Screen>      
  );
};

export default TestScreen;
