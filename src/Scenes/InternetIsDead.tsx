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

const page = new PageBuilder()
  .moveTo(1, 0)
  .print(Array.from({length: (40*25 - 60) }, () => "x").join(""))
  .print(" Internet is dead :(")
  .build();

function InternetIsDead() {
  return (
    <Screen
      page={page}
      crt
      blink
      baud={3000}
      aria-label="Home2"
    >
      <Title row={3} col={13} bg="green" fg="black">WELCOME</Title>
    </Screen>
  );  
}

export default InternetIsDead;