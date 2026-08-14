import './App.css';
import Description from './Components/Description';
import Image from './Components/Image';
import Name from './Components/Name';
import Price from './Components/Price';
import Card from 'react-bootstrap/Card';
import Alert from 'react-bootstrap/Alert';
function App() {
  var firstName = ""
  return (
    <div className='container'>  
      
      <Card style={{ width: '18rem' }}>
      <Image/>
      <Card.Body>
        <Name/>
        <Description/>
        <Price/>
      </Card.Body>
    </Card>

    {
      firstName === "" ? 
       <Alert  variant="danger" style={{marginTop : "20px"}}>
          Hello, there!
        </Alert>
      : 
      <Alert  variant="success" style={{marginTop : "20px"}}>
          Hello {firstName}
        </Alert>
    }
    </div>
  );
}

export default App;
