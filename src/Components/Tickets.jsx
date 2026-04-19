import { useState } from "react";
import {
  Section,
  Container,
  Title,
  Subtitle,
  Content,
  Cards,
  Card,
  Button,
  Form,
  FormHeader,
  FormGrid,
  FormGroup,
  Input,
  Select,
  Label,
  SubmitWrapper
} from "../Styles/Tickets";

const Tickets = () => {
  const [condicion, setCondicion] = useState("");

  return (
    <Section id="entradas">
      <Container>
        <Title id="inscripcion">Entradas</Title>
        <Subtitle>Completá tu inscripción y asegurá tu lugar en el evento.</Subtitle>

        <Content>
          <Form>
            <FormHeader>
              <div>
                <h3>Formulario de inscripción</h3>
                <p>Ingresá tus datos y seleccioná tu condición para avanzar al pago o confirmación.</p>
              </div>
            </FormHeader>

            <FormGrid>
              <FormGroup>
                <Label htmlFor="nombre">Nombre</Label>
                <Input id="nombre" type="text" placeholder="Tu nombre completo" />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="documento">DNI / CUIT / CUIL</Label>
                <Input id="documento" type="text" placeholder="12345678" />
              </FormGroup>
            </FormGrid>

            <FormGroup>
              <Label htmlFor="domicilio">Domicilio</Label>
              <Input id="domicilio" type="text" placeholder="Calle, número, barrio" />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="condicion">Condición</Label>
              <Select id="condicion" onChange={(e) => setCondicion(e.target.value)}>
                <option value="">Seleccionar</option>
                <option value="publico">Público general</option>
                <option value="estudiante">Estudiante</option>
                <option value="matriculado">Matriculado</option>
                <option value="director">Director FIRA</option>
              </Select>
            </FormGroup>

            {condicion === "matriculado" && (
              <FormGroup>
                <Label htmlFor="matricula">N° de matrícula</Label>
                <Input id="matricula" type="text" placeholder="Ingresá tu matrícula" />
              </FormGroup>
            )}

            {condicion === "estudiante" && (
              <FormGroup>
                <Label htmlFor="certificado">Certificado de alumno regular</Label>
                <Input id="certificado" type="file" />
              </FormGroup>
            )}

            {condicion === "director" && (
              <FormGroup>
                <Label htmlFor="codigo">Código de acceso</Label>
                <Input id="codigo" type="text" placeholder="Código recibido" />
              </FormGroup>
            )}

            <FormGroup>
              <Label htmlFor="facturacion">Datos para facturación (DNI/CUIT)</Label>
              <Input id="facturacion" type="text" placeholder="DNI o CUIT para factura" />
            </FormGroup>

            <FormGrid>
              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="tunombre@ejemplo.com" />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="celular">Celular</Label>
                <Input id="celular" type="text" placeholder="11 1234 5678" />
              </FormGroup>
            </FormGrid>

            <FormGroup>
              <Label htmlFor="empresa">Empresa</Label>
              <Input id="empresa" type="text" placeholder="Nombre de la empresa" />
            </FormGroup>

            <SubmitWrapper>
              <Button type="submit">ENVIAR</Button>
            </SubmitWrapper>
          </Form>

          <Cards>
            <Card>
              <h3>Público general</h3>
              <p>Acceso completo al evento con todas las actividades.</p>
              <Button onClick={() => window.open("LINK_PAGO")}>COMPRAR</Button>
            </Card>

            <Card>
              <h3>Estudiantes</h3>
              <p>Tarifa con descuento para estudiantes acreditados.</p>
              <Button onClick={() => window.open("LINK_PAGO")}>COMPRAR</Button>
            </Card>

            <Card>
              <h3>Matriculados</h3>
              <p>Beneficio especial para profesionales matriculados.</p>
              <Button onClick={() => window.open("LINK_PAGO")}>COMPRAR</Button>
            </Card>

            <Card>
              <h3>Directores FIRA</h3>
              <p>Acceso sin costo para directores registrados.</p>
            </Card>
          </Cards>
        </Content>
      </Container>
    </Section>
  );
};

export default Tickets;