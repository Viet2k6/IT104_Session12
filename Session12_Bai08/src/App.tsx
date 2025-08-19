import TableHead from './component/TableHead';
import Button from './component/Button';

function App() {
  const users = [
    {
      id: 1,
      name: 'Malcolm Lockyer',
      dob: '21/03/1961',
      gender: 'Nam',
      address: 'New York'
    },
    {
      id: 2,
      name: 'Maria',
      dob: '11/02/1990',
      gender: 'Nữ',
      address: 'London'
    }
  ];

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          backgroundColor: 'white',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)'
        }}
      >
        <TableHead />
        <tbody>
          {users.map((user, index) => {
            return (
              <tr key={user.id}>
                <td style={{ border: '1px solid #ddd', padding: '12px 16px', textAlign: 'center' }}>{index + 1}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px 16px', textAlign: 'center' }}>{user.name}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px 16px', textAlign: 'center' }}>{user.dob}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px 16px', textAlign: 'center' }}>{user.gender}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px 16px', textAlign: 'center' }}>{user.address}</td>
                <td
                  style={{
                    border: '1px solid #ddd',
                    padding: '10px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                >
                  <Button label="Sửa" type="edit" />
                  <Button label="Xóa" type="delete" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
