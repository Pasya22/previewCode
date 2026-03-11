import Paginator from './components/pagination';
import TableBlank from './components/table-blank';
import TableBody from './components/table-body';
import TableCaption from './components/table-caption';
import TableCell from './components/table-cell';
import TableFooter from './components/table-footer';
import TableHead from './components/table-head';
import TableHeader from './components/table-header';
import TableRoot from './components/table-root';
import TableRow from './components/table-row';
import { TableComponent } from './utils/models';

// Assign TableHeader as a static property on Table
(TableRoot as TableComponent).Header = TableHeader;
(TableRoot as TableComponent).Body = TableBody;
(TableRoot as TableComponent).Footer = TableFooter;
(TableRoot as TableComponent).Row = TableRow;
(TableRoot as TableComponent).Head = TableHead;
(TableRoot as TableComponent).Cell = TableCell;
(TableRoot as TableComponent).Caption = TableCaption;
(TableRoot as TableComponent).Pagination = Paginator;
(TableRoot as TableComponent).Blank = TableBlank;

const Table = TableRoot as TableComponent;

export { Table };
