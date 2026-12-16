import { Viz } from './Viz';

export function TelegramVisual({ tone = 'light', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  return (
    <Viz ratio={ratio} label="Animated flow: a Framer store cart sends an order to Telegram" tone={tone}>
      <div className="tg">
        <div className="tg__shop">
          <div className="tg__grid"><i /><i /><i /><i /></div>
          <div className="tg__cart"><span>3</span></div>
          <div className="tg__btn">Order now</div>
        </div>
        <div className="tg__line"><u /><u /><u /></div>
        <div className="tg__chat">
          <div className="tg__head"><b /><span>Orders</span></div>
          <div className="tg__msg tg__msg--1"><strong>New order #1042</strong><span>3 items · $84.00</span></div>
          <div className="tg__msg tg__msg--2"><span>Buyer: @maria</span><span>From: /shop/summer</span></div>
          <div className="tg__msg tg__msg--3"><strong>Confirmed</strong></div>
        </div>
      </div>
    </Viz>
  );
}
