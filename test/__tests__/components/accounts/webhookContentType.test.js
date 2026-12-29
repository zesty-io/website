import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useFormik } from 'formik';
import { accounts } from '../../../../src/components/accounts/constants';
import { FormSelect } from '../../../../src/components/accounts/ui/select/FormSelect';

const ContentTypeForm = () => {
  const formik = useFormik({ initialValues: { contentType: '' } });

  return (
    <form data-testid="form">
      <FormSelect
        label="Content Type"
        name="contentType"
        formik={formik}
        options={accounts.contentTypeOptions}
      />
    </form>
  );
};

describe('Webhook content type options', () => {
  // The accounts API rejects any other value.
  it.each(['application/json', 'application/x-www-form-urlencoded'])(
    'offers and submits %s',
    async (contentType) => {
      render(<ContentTypeForm />);

      fireEvent.mouseDown(screen.getByRole('combobox'));
      fireEvent.click(screen.getByRole('option', { name: contentType }));

      await waitFor(() =>
        expect(screen.getByTestId('form')).toHaveFormValues({ contentType }),
      );
    },
  );
});
