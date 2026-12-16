import { Viz } from './Viz';

export function TelegramVisual({ tone = 'light', ratio }: { tone?: 'light' | 'dark'; ratio?: string }) {
  return (
    <Viz ratio={ratio} label="Animated flow: a Framer store cart sends an order to Telegram" tone={tone}>
      <div className="tg">
        <div className="tg-shop">
          <div className="tg-grid"><i /><i /><i /><i /></div>
          <div className="tg-cart"><span>3</span></div>
          <div className="tg-btn">Order now</div>
        </div>
        <div className="tg-line"><u /><u /><u /></div>
        <div className="tg-chat">
          <div className="tg-head"><b /><span>Orders</span></div>
          <div className="tg-msg tg-msg--1"><strong>New order #1042</strong><span>3 items · $84.00</span></div>
          <div className="tg-msg tg-msg--2"><span>Buyer: @maria</span><span>From: /shop/summer</span></div>
          <div className="tg-msg tg-msg--3"><strong>Confirmed</strong></div>
        </div>
      </div>
    </Viz>
  );
}
