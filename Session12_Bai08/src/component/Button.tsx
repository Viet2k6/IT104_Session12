function Button(props: { label: string; type: string }) {
  const editStyle = {
    height: '32px',
    width: '60px',
    borderRadius: '6px',
    border: '1px solid #888',
    backgroundColor: 'white',
    color: 'black',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  const deleteStyle = {
    height: '32px',
    width: '60px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#e74c3c',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  let style = editStyle;
  const isEdit = props.type === 'edit';
  const isDelete = props.type === 'delete';

  if (!isEdit && isDelete) {
    style = deleteStyle;
  }

  return (
    <button style={style}>
      {props.label}
    </button>
  );
}

export default Button;
