import { useState } from "react";
import {
  Section, Container, Title, Subtitle, Content, Cards, Card, Button, Form,
  FormHeader, FormGrid, FormGroup, Input, Select, Label, SubmitWrapper, Message
} from "../Styles/Tickets";

const Tickets = () => {
  const [condicion, setCondicion] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const validate = (data) => {
    const newErrors = {};

    if (!data.nombre.trim()) newErrors.nombre = "El nombre es obligatorio";
    if (!data.domicilio.trim()) newErrors.domicilio = "El domicilio es obligatorio";
    if (!data.condicion) newErrors.condicion = "Seleccioná una condición";

    if (!data.email) {
      newErrors.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Email inválido";
    }

    if (!data.celular) {
      newErrors.celular = "El celular es obligatorio";
    } else if (!/^\d{8,15}$/.test(data.celular.replace(/\s/g, ""))) {
      newErrors.celular = "Número inválido";
    }

    // validaciones según condición
    if (data.condicion === "matriculado" && !data.matricula) {
      newErrors.matricula = "Ingresá tu matrícula";
    }

    if (data.condicion === "director" && !data.codigo) {
      newErrors.codigo = "Ingresá el código de acceso";
    }

    return newErrors;
  };

  return (
    <Section id="entradas">
      <Container>
        <Title id="inscripcion">Acreditaciones</Title>
        <Subtitle>Completá tu inscripción y asegurá tu lugar en el evento.</Subtitle>

        <Content>
          <Form
            onSubmit={async (e) => {
              e.preventDefault();

              const form = e.target;

              const data = {
                nombre: form.nombre.value,
                domicilio: form.domicilio.value,
                condicion: condicion,
                email: form.email.value,
                celular: form.celular.value,
                empresa: form.empresa.value,
                matricula: form.matricula?.value || "",
                codigo: form.codigo?.value || "",
              };

              const validationErrors = validate(data);

              if (Object.keys(validationErrors).length > 0) {
                setErrors(validationErrors);
                setStatus(null);
                return;
              }

              setErrors({});
              setStatus(null);

              try {
                await fetch(
                  "https://script.google.com/macros/s/AKfycbycdw4J79wWrzi7L_8JJZUrJDOYd-9xmGkEq6iMzttpMHo-UlVLuX4s0kqW51eykho1Bw/exec",
                  {
                    method: "POST",
                    mode: "no-cors",
                    body: JSON.stringify(data),
                  }
                );

                setStatus("success");
              } catch (error) {
                console.error(error);
                setStatus("error");
              }
            }}
          >
            <FormHeader>
              <div>
                <h3>Formulario de inscripción</h3>
                <p>Ingresá tus datos y seleccioná tu condición.</p>
              </div>
            </FormHeader>

            <FormGrid>
              <FormGroup>
                <Label>Nombre</Label>
                <Input name="nombre" />
                {errors.nombre && <small style={{ color: "red" }}>{errors.nombre}</small>}
              </FormGroup>

              <FormGroup>
                <Label>DNI / CUIT</Label>
                <Input name="documento" />
              </FormGroup>
            </FormGrid>

            <FormGroup>
              <Label>Domicilio</Label>
              <Input name="domicilio" />
              {errors.domicilio && <small style={{ color: "red" }}>{errors.domicilio}</small>}
            </FormGroup>

            <FormGroup>
              <Label>Condición</Label>
              <Select onChange={(e) => setCondicion(e.target.value)}>
                <option value="">Seleccionar</option>
                <option value="publico">Público general</option>
                <option value="estudiante">Estudiante</option>
                <option value="matriculado">Matriculado</option>
                <option value="director">Director FIRA</option>
              </Select>
              {errors.condicion && <small style={{ color: "red" }}>{errors.condicion}</small>}
            </FormGroup>

            {/* CAMPOS DINÁMICOS */}
            {condicion === "matriculado" && (
              <FormGroup>
                <Label>N° de matrícula</Label>
                <Input name="matricula" />
                {errors.matricula && <small style={{ color: "red" }}>{errors.matricula}</small>}
              </FormGroup>
            )}

            {condicion === "estudiante" && (
              <FormGroup>
                <Label>Certificado de alumno regular</Label>
                <Input name="certificado" type="file" />
              </FormGroup>
            )}

            {condicion === "director" && (
              <FormGroup>
                <Label>Código de acceso</Label>
                <Input name="codigo" />
                {errors.codigo && <small style={{ color: "red" }}>{errors.codigo}</small>}
              </FormGroup>
            )}

            <FormGrid>
              <FormGroup>
                <Label>Email</Label>
                <Input name="email" />
                {errors.email && <small style={{ color: "red" }}>{errors.email}</small>}
              </FormGroup>

              <FormGroup>
                <Label>Celular</Label>
                <Input name="celular" />
                {errors.celular && <small style={{ color: "red" }}>{errors.celular}</small>}
              </FormGroup>
            </FormGrid>

            <FormGroup>
              <Label>Empresa</Label>
              <Input name="empresa" />
            </FormGroup>

            <SubmitWrapper>
              <Button type="submit">ENVIAR</Button>
            </SubmitWrapper>

            {/* MENSAJES */}
            {status === "success" && (
              <Message success>
                ✅ Tu inscripción fue enviada correctamente.
              </Message>
            )}

            {status === "error" && (
              <Message>
                ❌ Ocurrió un error al enviar.
              </Message>
            )}
          </Form>

          <Cards>
            <Card>
              <h3>Público general</h3>
              <p>Acceso completo al evento.</p>
              <Button onClick={() => window.open("LINK_PAGO")}>COMPRAR</Button>
            </Card>

            <Card>
              <h3>Estudiantes</h3>
              <p>Tarifa con descuento.</p>
              <Button onClick={() => window.open("LINK_PAGO")}>COMPRAR</Button>
            </Card>

            <Card>
              <h3>Matriculados</h3>
              <p>Beneficio especial.</p>
              <Button onClick={() => window.open("LINK_PAGO")}>COMPRAR</Button>
            </Card>

            <Card>
              <h3>Directores FIRA</h3>
              <p>Acceso sin costo.</p>
            </Card>
          </Cards>
        </Content>
      </Container>
    </Section>
  );
};

export default Tickets;