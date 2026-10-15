import {
  Button,
  Checkbox,
  Divider,
  Grid,
  Modal,
  Select,
  TextInput,
  Textarea,
} from "@mantine/core";
import type { FormSubmitHandler } from "../types";

interface QuoteModalProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: FormSubmitHandler;
}

/**
 * Quote request, opened from the navigation bar.
 *
 * The surface is `--color-white`: the previous `theme.colors.dark["2"]` was a
 * stock Mantine grey outside this palette, and left the ink-coloured headings
 * on a dark background.
 */
function QuoteModal({ opened, onClose, onSubmit }: QuoteModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      radius="xs"
      padding="md"
      size="lg"
      bg="var(--color-white)"
      withOverlay
      withCloseButton={false}
    >
      <div className="quote-form">
        <form onSubmit={onSubmit}>
          <Grid className="input-check">
            <Grid.Col span={12}>
              <h4>Formulaire de demande de dévis</h4>
              <p>
                Demandez un devis pour obtenir une tarification personnalisée.
                Veuillez prendre un moment pour remplir le formulaire.
              </p>
              <Divider />
            </Grid.Col>
            <Grid.Col span={12}>
              <Checkbox label="Evaluation" name="evaluation" />
              <Checkbox label="Installation" name="installation" />
              <Checkbox label="Maintenance" name="maintenance" />
              <Checkbox label="Livraison" name="livraison" />
              <Checkbox label="Autre" name="autre" />
            </Grid.Col>
            <Grid.Col span={12}>
              <Textarea
                label="Veuillez nous fournir toute information que vous jugez importante"
                name="message"
                required
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Select
                data={["Critique", "Majeur", "Moyen", "Mineur"]}
                label="Veuillez indiquer l'urgence de votre demande"
                name="urgency"
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                type="text"
                placeholder="Votre nom complet*"
                name="full_name"
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                type="text"
                placeholder="Ville*"
                name="city"
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                type="text"
                placeholder="Numéro de téléphone*"
                name="phone"
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                type="text"
                placeholder="Adresse email"
                name="email"
                required
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Button type="submit">Envoyer message</Button>
            </Grid.Col>
          </Grid>
        </form>
      </div>
    </Modal>
  );
}

export default QuoteModal;
