function SendMessageForm({ sendMessage }) {
  return (
    <>
      <form onSubmit={sendMessage} className="newMessageInput">
        <textarea
          id="messageText"
          name="messageText"
          type="text"
          className="newMessageInputBox"
          placeholder="Message"
        ></textarea>
        <button>Send</button>
      </form>
    </>
  );
}
export default SendMessageForm;
