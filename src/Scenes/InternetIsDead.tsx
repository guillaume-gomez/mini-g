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
  .print(Array.from({length:20}, () => "x").join(""))
  .print("Internet is dead :)")
  .build();

function InternetIsDead() {
  return (
    <Screen
      page={page}
      crt
      blink
      baud={100}
      aria-label="Home2"
    >
      <Title row={3} col={11} bg="green" fg="black">WELCOME</Title>
    </Screen>
  );  
}

export default InternetIsDead;